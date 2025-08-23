package com.melodify.app.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.melodify.app.data.Prefs
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class SplashActivity : AppCompatActivity() {
	override fun onCreate(savedInstanceState: Bundle?) {
		super.onCreate(savedInstanceState)

		lifecycleScope.launch {
			// Small delay to display splash
			delay(750)
			val prefs = Prefs(this@SplashActivity)
			val hasOnboarded = prefs.getHasOnboarded()
			val loggedIn = prefs.getLoggedIn()
			when {
				!hasOnboarded -> startActivity(Intent(this@SplashActivity, OnboardingActivity::class.java))
				!loggedIn -> startActivity(Intent(this@SplashActivity, LoginActivity::class.java))
				else -> startActivity(Intent(this@SplashActivity, MainActivity::class.java))
			}
			finish()
		}
	}
}