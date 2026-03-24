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
