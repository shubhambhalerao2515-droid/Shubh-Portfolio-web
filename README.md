# Shubh Portfolio Web

A modern, responsive personal portfolio for **Shubham Madhav Bhalerao**, showcasing his AWS Cloud and DevOps journey through hands-on projects, skills, experience, and learning milestones.

## About the project

This portfolio is built as a cinematic, streaming-service-inspired website. It combines a bold visual style with practical information about Shubham's cloud engineering goals, technical skills, and real-world AWS and Terraform implementations.

Visitors can explore:

- Personal introduction and career goals
- AWS and Terraform projects
- Cloud, networking, Linux, container, and CI/CD skills
- Education, training, internship, and certificates
- A hands-on learning roadmap
- Email, GitHub, LinkedIn, and location links

## Featured projects

| Project | Focus | Status |
|---|---|---|
| VPC Peering Across Regions | Cross-region private networking | Implemented |
| VPC and Networking with Modules | Reusable AWS network environments | Implemented |
| EC2 with Reusable Modules | Modular compute provisioning | Planned learning project |
| EC2 Start/Stop Scheduler | Automated EC2 cost control | Implemented |
| Security Groups with Modules | Repeatable network access rules | Implemented |
| RDS PostgreSQL with KMS | Encrypted PostgreSQL database | Implemented |
| AWS VPC Endpoints | Private access to AWS services | Implemented |
| S3 Static Website Hosting | Serverless static hosting | HTTPS setup in progress |

Project cards link to the corresponding implementations in the [AWS with Terraform repository](https://github.com/shubhambhalerao2515-droid/aws-with-terraform).

## Technologies used

- **Frontend:** HTML5, CSS3, and JavaScript
- **Animations:** GSAP and ScrollTrigger
- **Typography:** Google Fonts
- **Cloud:** EC2, VPC, S3, IAM, RDS, ALB, CloudFront, ACM, and KMS
- **Infrastructure as Code:** Terraform
- **Networking:** TCP/IP, DNS, CIDR, subnets, route tables, gateways, security groups, peering, and endpoints
- **Operating systems:** Ubuntu and Amazon Linux
- **Containers:** Docker, Docker Hub, and Docker Compose
- **Automation:** GitHub Actions and CI/CD workflows
- **Version control:** Git and GitHub
- **Programming:** Python and C

## Project structure

```text
.
├── index.html       # Page structure and portfolio sections
├── style.css        # Visual design, layout, and responsive styles
├── app1.js          # Portfolio content and primary dynamic rendering
├── app2.js          # Animation and interaction support
├── app3.js          # Additional page behavior
├── app4.js          # Additional page behavior
├── app5.js          # Additional page behavior
├── app6.js          # Additional page behavior
├── app7.js          # Additional page behavior
├── app8.js          # Final page behavior
└── me.jpg           # Profile image
```

## Run locally

No build tools or package installation are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/shubhambhalerao2515-droid/Shubh-Portfolio-web.git
   cd Shubh-Portfolio-web
   ```

2. Start a local web server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

You can also open `index.html` directly, but the local server is recommended for the most consistent behavior.

## Customize the portfolio

Most portfolio content is managed in `app1.js`:

- Name and introduction
- Projects, descriptions, technologies, and links
- Skills and learning notes
- Education and experience
- Contact and social links

To personalize the site:

1. Replace `me.jpg` with your own profile image.
2. Edit the `me` object in `app1.js`.
3. Adjust colors, layout, and animations in `style.css`.

## Contact

- **Email:** [shubhambhalerao2515@gmail.com](mailto:shubhambhalerao2515@gmail.com)
- **GitHub:** [shubhambhalerao2515-droid](https://github.com/shubhambhalerao2515-droid)
- **LinkedIn:** [shubham-bhalerao-devops](https://www.linkedin.com/in/shubham-bhalerao-devops/)
- **Location:** Pune, Maharashtra, India

## License

No license is currently specified for this repository.
