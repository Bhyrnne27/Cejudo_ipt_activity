from rest_framework import serializers
from .models import Student, Course, Enrollment

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = "__all__"

class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = "__all__"

class EnrollmentSerializer(serializers.ModelSerializer):
    student_detail = StudentSerializer(source="student", read_only=True)
    course_detail = CourseSerializer(source="course", read_only=True)

    class Meta:
        model = Enrollment
        fields = ["id", "student", "course", "enrolled_at", "student_detail", "course_detail"]