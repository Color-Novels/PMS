terraform {
  backend "s3" {
    bucket       = "pms-thoduwawa-terraform-state-218014315528"
    key          = "pms/infra/terraform.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true
  }
}