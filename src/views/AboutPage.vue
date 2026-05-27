<script setup lang="ts">
import { bio, skills, timeline } from '@/data/profile'
import TimelineItem from '@/components/TimelineItem.vue'
</script>

<template>
  <div class="max-w-3xl mx-auto space-y-10">
    <!-- Bio -->
    <section class="glass glass-strong p-8 text-center">
      <h1 class="text-3xl font-extrabold tracking-tight">{{ bio.name }}</h1>
      <p class="mt-2 text-lg text-black/50 dark:text-white/40">{{ bio.title }}</p>
      <p class="mt-6 text-black/65 dark:text-white/45 leading-relaxed max-w-xl mx-auto">
        {{ bio.description[0] }}
      </p>
    </section>

    <!-- Bio extended -->
    <section class="glass p-8">
      <p class="text-black/65 dark:text-white/45 leading-relaxed">
        {{ bio.description[1] }}
      </p>
    </section>

    <!-- Skills -->
    <section class="glass p-8">
      <h2 class="text-xl font-bold mb-6 tracking-tight">Skills</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="skill in skills" :key="skill.name" class="space-y-1">
          <div class="flex justify-between text-sm">
            <span class="font-medium">{{ skill.name }}</span>
            <span class="text-black/35 dark:text-white/25">{{ skill.level }}%</span>
          </div>
          <div class="h-2 rounded-full bg-black/8 dark:bg-white/8 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              style="background: linear-gradient(135deg, #a78bfa, #60a5fa)"
              :style="{ width: `${skill.level}%` }"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="glass p-8">
      <h2 class="text-xl font-bold mb-6 tracking-tight">My Journey</h2>
      <div class="mt-4">
        <TimelineItem
          v-for="entry in timeline"
          :key="entry.year"
          :year="entry.year"
          :title="entry.title"
          :description="entry.description"
        />
      </div>
    </section>
  </div>
</template>
