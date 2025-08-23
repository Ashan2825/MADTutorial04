package com.melodify.app.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.melodify.app.R
import com.melodify.app.databinding.FragmentOnboardingPageBinding

class OnboardingPageFragment : Fragment() {
	private var _binding: FragmentOnboardingPageBinding? = null
	private val binding get() = _binding!!

	override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
		_binding = FragmentOnboardingPageBinding.inflate(inflater, container, false)
		return binding.root
	}

	override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
		super.onViewCreated(view, savedInstanceState)
		when (requireArguments().getInt(ARG_PAGE)) {
			1 -> {
				binding.title.setText(R.string.onboarding_title_1)
				binding.subtitle.setText(R.string.onboarding_sub_1)
				binding.icon.setImageResource(R.drawable.ic_onboard_discover)
			}
			2 -> {
				binding.title.setText(R.string.onboarding_title_2)
				binding.subtitle.setText(R.string.onboarding_sub_2)
				binding.icon.setImageResource(R.drawable.ic_onboard_ai)
			}
			else -> {
				binding.title.setText(R.string.onboarding_title_3)
				binding.subtitle.setText(R.string.onboarding_sub_3)
				binding.icon.setImageResource(R.drawable.ic_onboard_share)
			}
		}
	}

	override fun onDestroyView() {
		super.onDestroyView()
		_binding = null
	}

	companion object {
		private const val ARG_PAGE = "page"
		fun newInstance(page: Int): OnboardingPageFragment = OnboardingPageFragment().apply {
			arguments = Bundle().apply { putInt(ARG_PAGE, page) }
		}
	}
}