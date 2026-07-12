from django.db import models


class Job(models.Model):

    JOB_TYPES = [
        ("Full Time", "Full Time"),
        ("Internship", "Internship"),
        ("Part Time", "Part Time"),
        ("Remote", "Remote"),
    ]

    title = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    location = models.CharField(max_length=200)

    salary = models.CharField(max_length=100)

    experience = models.CharField(max_length=100)

    job_type = models.CharField(
        max_length=20,
        choices=JOB_TYPES,
        default="Full Time"
    )

    description = models.TextField()

    skills = models.TextField()

    posted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title