package com.melodify.app.data

import android.content.Context
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking

private val Context.dataStore by preferencesDataStore(name = "melodify_prefs")

class Prefs(private val context: Context) {
	private object Keys {
		val HAS_ONBOARDED = booleanPreferencesKey("has_onboarded")
		val LOGGED_IN = booleanPreferencesKey("logged_in")
	}

	fun setHasOnboarded(value: Boolean) = runBlocking {
		context.dataStore.edit { it[Keys.HAS_ONBOARDED] = value }
	}

	fun setLoggedIn(value: Boolean) = runBlocking {
		context.dataStore.edit { it[Keys.LOGGED_IN] = value }
	}

	fun getHasOnboarded(): Boolean = runBlocking {
		val prefs: Preferences = context.dataStore.data.first()
		prefs[Keys.HAS_ONBOARDED] ?: false
	}

	fun getLoggedIn(): Boolean = runBlocking {
		val prefs: Preferences = context.dataStore.data.first()
		prefs[Keys.LOGGED_IN] ?: false
	}
}