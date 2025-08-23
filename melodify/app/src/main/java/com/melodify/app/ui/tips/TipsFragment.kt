package com.melodify.app.ui.tips

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import com.melodify.app.databinding.FragmentTipsBinding

class TipsFragment : Fragment() {
	private var _binding: FragmentTipsBinding? = null
	private val binding get() = _binding!!

	override fun onCreateView(inflater: LayoutInflater, container: ViewGroup?, savedInstanceState: Bundle?): View {
		_binding = FragmentTipsBinding.inflate(inflater, container, false)
		return binding.root
	}

	override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
		super.onViewCreated(view, savedInstanceState)
		binding.tip1.text = "Weekly Music Trends"
		binding.tip2.text = "Master Playlists"
		binding.tip3.text = "Mix & Share Favorites"
	}

	override fun onDestroyView() {
		super.onDestroyView()
		_binding = null
	}
}