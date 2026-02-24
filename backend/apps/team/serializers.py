from rest_framework import serializers
from .models import TeamMember
from apps.expertises.serializers import ExpertiseListSerializer


class TeamMemberListSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ['id', 'name', 'role', 'photo', 'order']


class TeamMemberDetailSerializer(serializers.ModelSerializer):
    expertises = ExpertiseListSerializer(many=True, read_only=True)

    class Meta:
        model = TeamMember
        fields = '__all__'
