# Infrastructure

This Terraform stack provisions a simple single-host AWS deployment for the PMS app in `ap-south-1`.

It creates:

- One EC2 instance sized `t3.micro`
- One `20 GB` `gp3` root volume for the host OS and Docker image/cache storage
- One additional `20 GB` `gp3` EBS volume mounted at `/data/postgres`
- One Elastic IP associated with the EC2 instance
- One private, versioned, encrypted S3 bucket for backups
- One private ECR repository with immutable tags and a lifecycle policy that keeps the newest 5 images
- One security group allowing HTTP and HTTPS (admin access via SSM Session Manager, not SSH)
- One IAM role/profile so the instance can use SSM and write backups to the S3 bucket
- One GitHub Actions OIDC provider and IAM role for pushing images to ECR without static AWS keys

## Files

- `main.tf`: AWS resources
- `variables.tf`: configurable inputs and defaults
- `outputs.tf`: useful outputs after apply
- `user_data.sh.tftpl`: host bootstrap script

## Usage

1. Review `variables.tf` and update defaults if needed, especially:

   - `backup_bucket_name`
   - `github_owner`
   - `github_repo`
   - `ubuntu_ami_id`

2. Apply:

   ```bash
   terraform init
   terraform plan
   terraform apply
   ```

3. In GitHub repository variables, set:

   - `AWS_GITHUB_ACTIONS_ROLE_ARN` to the Terraform output `github_actions_role_arn`
   - `AWS_REGION` to your deployment region, for example `ap-south-1`
   - `ECR_REPOSITORY` to the Terraform output `ecr_repository_name`
   - `BACKUP_BUCKET_NAME` to the Terraform output `backup_bucket_name` (compose files are synced to `s3://…/deploy/` on each publish)
   - `INSTANCE_ID` to the Terraform output `instance_id` (SSM deploy targets this host directly)

   Optional: if `BACKUP_BUCKET_NAME` is omitted, the publish workflow falls back to the same default as Terraform `backup_bucket_name`. `INSTANCE_ID` has no default—set it after each instance replacement.

## After Provisioning

The instance bootstrap prepares `/data/postgres`, mounts the attached EBS volume there, and creates a `2 GiB` swap file.

To run the app on the instance:

Images are built elsewhere (for example GitHub Actions) and pushed to ECR. You do **not** need the full repository on the server—only the compose files and environment config.

For routine releases, the `Publish App Image` workflow uploads `docker-compose.yml` and the pinned `docker-compose.prod.yml` to the backup bucket under `deploy/`, then runs the same pull / `up` / migrate steps on the EC2 host via SSM. You still need an initial `.env` on the server under `/opt/pms` (not stored in the bucket by CI).

1. **Bootstrap only:** create a directory on the instance (for example `/opt/pms`) and copy into it:

   - `docker-compose.yml`
   - `docker-compose.prod.yml`
   - `.env` (production values; create or copy from your secrets store)

   Use any method you prefer (SCP, SSM, Ansible, etc.).

2. From that directory, log Docker into ECR with the instance role:

   ```bash
   aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-south-1.amazonaws.com
   ```

3. From the same directory, pull and start the pinned production image:

   The workflow does not commit the image tag back to Git, so the tag in the repository copy of `docker-compose.prod.yml` may be outdated. Use the copy under `s3://<backup-bucket>/deploy/`, or set `image` to the tag you want first.

   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml pull app
   docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
   ```

4. Run database migrations:
   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml exec app ./node_modules/.bin/prisma migrate deploy
   ```

## Notes

- This stack assumes the AWS account has a default VPC and default subnets in `ap-south-1`.
- The root volume is explicitly set to `20 GB gp3` so pulled images and containers have enough space on the OS disk (Postgres data lives on the attached volume).
- The production compose override binds Postgres data to `/data/postgres`, which is the attached EBS volume prepared by the instance bootstrap.
- The GitHub Actions role ARN and ECR repository URL are exported as Terraform outputs for workflow configuration.
