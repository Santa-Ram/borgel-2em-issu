from rest_framework import serializers
from .models import Post, Tag
from apps.expertises.serializers import ExpertiseListSerializer


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug']


class PostListSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    expertise = ExpertiseListSerializer(read_only=True)

    class Meta:
        model = Post
        fields = ['id', 'title', 'slug', 'excerpt', 'cover_image', 'expertise', 'tags', 'views', 'created_at']


class PostDetailSerializer(serializers.ModelSerializer):
    tags = TagSerializer(many=True, read_only=True)
    expertise = ExpertiseListSerializer(read_only=True)

    class Meta:
        model = Post
        fields = '__all__'
