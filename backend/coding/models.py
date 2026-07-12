from django.db import models

class CodingProblem(models.Model):
    DIFFICULTY = (
        ("Easy", "Easy"),
        ("Medium", "Medium"),
        ("Hard", "Hard"),
    )

    title = models.CharField(max_length=200)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY)
    description = models.TextField()
    starter_code = models.TextField()
    sample_input = models.TextField()
    expected_output = models.TextField()

    def __str__(self):
        return self.title