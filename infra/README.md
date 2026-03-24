# Infrastructure

This Terraform stack provisions a simple single-host AWS deployment for the PMS app in `ap-south-1`.

It creates:

- One EC2 instance sized `t3.small`
- One `20 GB` `gp3` root volume for the host OS and Docker build workspace
- One additional `20 GB` `gp3` EBS volume mounted at `/data/postgres`
- One private, versioned, encrypted S3 bucket for backups
- One security group for SSH, HTTP, HTTPS, and direct app traffic on `3000`
- One IAM role/profile so the instance can use SSM and write backups to the S3 bucket

## Files

- `main.tf`: AWS resources
- `variables.tf`: configurable inputs
- `outputs.tf`: useful outputs after apply
- `user_data.sh.tftpl`: host bootstrap script
- `terraform.tfvars.example`: example variable values

## Usage

1. Copy the example vars file:

   ```bash
   cp terraform.tfvars.example terraform.tfvars
   ```

2. Update at least:

   - `backup_bucket_name`
   - `ssh_ingress_cidrs`
   - optionally `key_name`

3. Apply:

   ```bash
   terraform init
   terraform plan
   terraform apply
   ```

## After Provisioning

The instance bootstrap installs Docker and Docker Compose, prepares `/data/postgres`, and mounts the attached EBS volume there.

To run the app on the instance:

1. Place the repo on the server, for example under `/opt/pms`
2. Create `.env`
3. Start:

   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
   ```

4. Migrate
   ```bash
   docker compose -f docker-compose.yml -f docker-compose.prod.yml exec app npx prisma migrate deploy
   ```

## Notes

- This stack assumes the AWS account has a default VPC and default subnets in `ap-south-1`.
- The root volume is explicitly set to `20 GB gp3` so local Docker image builds have enough space.
- The production compose override binds Postgres data to `/data/postgres`, which is the attached EBS volume prepared by the instance bootstrap.
