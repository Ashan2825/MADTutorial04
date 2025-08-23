package com.melodify.app.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.viewpager2.widget.ViewPager2
import com.google.android.material.button.MaterialButton
import com.melodify.app.R
import com.melodify.app.data.Prefs

class OnboardingActivity : AppCompatActivity() {
	private lateinit var viewPager: ViewPager2
	private lateinit var nextButton: MaterialButton
	private lateinit var skipButton: MaterialButton

	override fun onCreate(savedInstanceState: Bundle?) {
		super.onCreate(savedInstanceState)
		setContentView(R.layout.activity_onboarding)
		viewPager = findViewById(R.id.pager)
		nextButton = findViewById(R.id.btn_next)
		skipButton = findViewById(R.id.btn_skip)

		viewPager.adapter = OnboardingPagerAdapter(this)

		skipButton.setOnClickListener { finishOnboarding() }
		nextButton.setOnClickListener {
			if (viewPager.currentItem < 2) {
				viewPager.currentItem = viewPager.currentItem + 1
			} else {
				finishOnboarding()
			}
		}
	}

	private fun finishOnboarding() {
		Prefs(this).setHasOnboarded(true)
		startActivity(Intent(this, LoginActivity::class.java))
		finish()
	}
}