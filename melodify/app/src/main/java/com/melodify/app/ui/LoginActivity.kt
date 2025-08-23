package com.melodify.app.ui

import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.android.material.textfield.TextInputEditText
import com.google.android.material.button.MaterialButton
import com.melodify.app.R
import com.melodify.app.data.Prefs
import com.melodify.app.util.InputValidator

class LoginActivity : AppCompatActivity() {
	override fun onCreate(savedInstanceState: Bundle?) {
		super.onCreate(savedInstanceState)
		setContentView(R.layout.activity_login)

		val email: TextInputEditText = findViewById(R.id.edit_email)
		val password: TextInputEditText = findViewById(R.id.edit_password)
		val loginBtn: MaterialButton = findViewById(R.id.btn_login)

		loginBtn.setOnClickListener {
			val emailVal = email.text?.toString().orEmpty()
			val passVal = password.text?.toString().orEmpty()
			if (!InputValidator.isValidEmail(emailVal)) {
				Toast.makeText(this, "Invalid email", Toast.LENGTH_SHORT).show()
				return@setOnClickListener
			}
			if (passVal.length < 4) {
				Toast.makeText(this, "Password too short", Toast.LENGTH_SHORT).show()
				return@setOnClickListener
			}
			Prefs(this).setLoggedIn(true)
			startActivity(Intent(this, MainActivity::class.java))
			finish()
		}
	}
}