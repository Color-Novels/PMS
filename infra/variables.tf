variable "aws_region" {
  description = "AWS region for the deployment."
  type        = string
  default     = "ap-south-1"
}

variable "project_name" {
  description = "Project name used as a prefix for AWS resources."
  type        = string
  default     = "pms-thoduwawa"
}

variable "instance_type" {
  description = "EC2 instance type for the application host."
  type        = string
  default     = "t3.small"
}

variable "root_volume_size" {
  description = "Size of the EC2 root volume in GiB."
  type        = number
  default     = 20
}

variable "root_volume_type" {
  description = "EBS volume type for the EC2 root volume."
  type        = string
  default     = "gp3"
}

variable "key_name" {
  description = "Optional existing EC2 key pair name for SSH access."
  type        = string
  default     = null
}

variable "ssh_ingress_cidrs" {
  description = "CIDR blocks allowed to SSH to the instance."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "app_ingress_cidrs" {
  description = "CIDR blocks allowed to reach the application over HTTPS."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "postgres_data_volume_size" {
  description = "Size of the EBS volume mounted at /data/postgres."
  type        = number
  default     = 20
}

variable "postgres_data_device_name" {
  description = "EC2 device name for the attached Postgres data volume."
  type        = string
  default     = "/dev/sdf"
}

variable "backup_bucket_name" {
  description = "Globally unique S3 bucket name for backups."
  type        = string
}

variable "tags" {
  description = "Additional tags applied to created resources."
  type        = map(string)
  default     = {}
}

variable "github_owner" {
  description = "GitHub organization or username owning the repository."
  type        = string
  default     = "Color-Novels"
}

variable "github_repo" {
  description = "GitHub repository name."
  type        = string
  default     = "PMS"
}

variable "ecr_image_retention_count" {
  description = "Maximum number of images to keep in the application ECR repository."
  type        = number
  default     = 5
}
