package com.melodify.app.fragments

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.fragment.app.Fragment
import com.melodify.app.R

class OnboardingFragment : Fragment() {

    companion object {
        private const val ARG_POSITION = "position"

        fun newInstance(position: Int): OnboardingFragment {
            val fragment = OnboardingFragment()
            val args = Bundle()
            args.putInt(ARG_POSITION, position)
            fragment.arguments = args
            return fragment
        }
    }

    override fun onCreateView(
        inflater: LayoutInflater,
        container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        return inflater.inflate(R.layout.fragment_onboarding, container, false)
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val position = arguments?.getInt(ARG_POSITION) ?: 0
        
        val ivOnboarding = view.findViewById<ImageView>(R.id.iv_onboarding)
        val tvTitle = view.findViewById<TextView>(R.id.tv_title)
        val tvSubtitle = view.findViewById<TextView>(R.id.tv_subtitle)

        when (position) {
            0 -> {
                ivOnboarding.setImageResource(R.drawable.ic_search)
                ivOnboarding.setBackgroundResource(R.drawable.gradient_background)
                ivOnboarding.setPadding(80, 80, 80, 80)
                tvTitle.text = getString(R.string.onboard_title_1)
                tvSubtitle.text = getString(R.string.onboard_subtitle_1)
            }
            1 -> {
                ivOnboarding.setImageResource(R.drawable.ic_tips)
                ivOnboarding.setBackgroundResource(R.drawable.gradient_background)
                ivOnboarding.setPadding(80, 80, 80, 80)
                tvTitle.text = getString(R.string.onboard_title_2)
                tvSubtitle.text = getString(R.string.onboard_subtitle_2)
            }
            2 -> {
                ivOnboarding.setImageResource(R.drawable.ic_person)
                ivOnboarding.setBackgroundResource(R.drawable.gradient_background)
                ivOnboarding.setPadding(80, 80, 80, 80)
                tvTitle.text = getString(R.string.onboard_title_3)
                tvSubtitle.text = getString(R.string.onboard_subtitle_3)
            }
        }
    }
}