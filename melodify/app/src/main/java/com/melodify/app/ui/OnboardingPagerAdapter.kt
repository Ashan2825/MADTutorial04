package com.melodify.app.ui

import androidx.appcompat.app.AppCompatActivity
import androidx.fragment.app.Fragment
import androidx.viewpager2.adapter.FragmentStateAdapter

class OnboardingPagerAdapter(activity: AppCompatActivity) : FragmentStateAdapter(activity) {
	override fun getItemCount(): Int = 3
	override fun createFragment(position: Int): Fragment = when (position) {
		0 -> OnboardingPageFragment.newInstance(1)
		1 -> OnboardingPageFragment.newInstance(2)
		else -> OnboardingPageFragment.newInstance(3)
	}
}