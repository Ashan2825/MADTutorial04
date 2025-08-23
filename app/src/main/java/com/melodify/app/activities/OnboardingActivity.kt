package com.melodify.app.activities

import android.content.Intent
import android.os.Bundle
import android.view.View
import android.widget.Button
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.viewpager2.widget.ViewPager2
import com.melodify.app.R
import com.melodify.app.adapters.OnboardingAdapter

class OnboardingActivity : AppCompatActivity() {

    private lateinit var viewPager: ViewPager2
    private lateinit var btnNext: Button
    private lateinit var tvSkip: TextView
    private lateinit var indicator1: View
    private lateinit var indicator2: View
    private lateinit var indicator3: View

    private val indicators by lazy { listOf(indicator1, indicator2, indicator3) }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_onboarding)

        initViews()
        setupViewPager()
        setupClickListeners()
    }

    private fun initViews() {
        viewPager = findViewById(R.id.viewPager)
        btnNext = findViewById(R.id.btn_next)
        tvSkip = findViewById(R.id.tv_skip)
        indicator1 = findViewById(R.id.indicator_1)
        indicator2 = findViewById(R.id.indicator_2)
        indicator3 = findViewById(R.id.indicator_3)
    }

    private fun setupViewPager() {
        val adapter = OnboardingAdapter(this)
        viewPager.adapter = adapter

        viewPager.registerOnPageChangeCallback(object : ViewPager2.OnPageChangeCallback() {
            override fun onPageSelected(position: Int) {
                super.onPageSelected(position)
                updateIndicators(position)
                updateButtonText(position)
            }
        })
    }

    private fun setupClickListeners() {
        btnNext.setOnClickListener {
            val currentPosition = viewPager.currentItem
            if (currentPosition < 2) {
                viewPager.currentItem = currentPosition + 1
            } else {
                navigateToMain()
            }
        }

        tvSkip.setOnClickListener {
            navigateToMain()
        }
    }

    private fun updateIndicators(position: Int) {
        indicators.forEachIndexed { index, indicator ->
            indicator.setBackgroundResource(
                if (index == position) R.drawable.indicator_selected
                else R.drawable.indicator_unselected
            )
        }
    }

    private fun updateButtonText(position: Int) {
        btnNext.text = if (position == 2) getString(R.string.get_started) else getString(R.string.next)
    }

    private fun navigateToMain() {
        startActivity(Intent(this, MainActivity::class.java))
        finish()
    }
}