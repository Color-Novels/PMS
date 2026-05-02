output "instance_id" {
  description = "EC2 instance ID for the application host."
  value       = aws_instance.app.id
}

output "instance_public_ip" {
  description = "Public IP address of the application host."
  value       = aws_instance.app.public_ip
}

output "instance_public_dns" {
  description = "Public DNS name of the application host."
  value       = aws_instance.app.public_dns
}

output "postgres_data_volume_id" {
  description = "EBS volume ID attached for Postgres data."
  value       = aws_ebs_volume.postgres_data.id
}

output "backup_bucket_name" {
  description = "S3 bucket used for backups."
  value       = aws_s3_bucket.backups.id
}

output "ecr_repository_url" {
  description = "ECR repository URL for the application image."
  value       = aws_ecr_repository.app.repository_url
}

output "ecr_repository_name" {
  description = "ECR repository name for the application image."
  value       = aws_ecr_repository.app.name
}

output "github_actions_role_arn" {
  description = "ARN of the IAM role for GitHub Actions to assume."
  value       = aws_iam_role.github_actions.arn
}
