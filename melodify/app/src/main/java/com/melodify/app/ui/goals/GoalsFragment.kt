package com.melodify.app.ui.goals

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.melodify.app.databinding.FragmentGoalsBinding

class GoalsFragment : Fragment() {
	private var _binding: FragmentGoalsBinding? = null
	private val binding get() = _binding!!

	override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
		_binding = FragmentGoalsBinding.inflate(inflater, container, false)
		return binding.root
	}

	override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
		super.onViewCreated(view, savedInstanceState)
		binding.goal1.progress = 60
		binding.goal2.progress = 30
	}

	override fun onDestroyView() {
		super.onDestroyView()
		_binding = null
	}
}