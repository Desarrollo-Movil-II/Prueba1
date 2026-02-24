package com.examen_01

import android.content.Context
import com.facebook.react.bridge.ReactApplicationContext

class NativeLocalStorageModule(reactContext: ReactApplicationContext) : NativeLocalStorageSpec(reactContext) {

  override fun getName() = NAME

  override fun setItem(value: String, key: String) {
    val sharedPref = getReactApplicationContext().getSharedPreferences("localSP", Context.MODE_PRIVATE)
    sharedPref.edit().putString(key, value).apply()
  }

  override fun getItem(key: String): String? {
    val sharedPref = getReactApplicationContext().getSharedPreferences("localSP", Context.MODE_PRIVATE)
    return sharedPref.getString(key, null)
  }

  override fun removeItem(key: String) {
    val sharedPref = getReactApplicationContext().getSharedPreferences("localSP", Context.MODE_PRIVATE)
    sharedPref.edit().remove(key).apply()
  }

  override fun clear() {
    val sharedPref = getReactApplicationContext().getSharedPreferences("localSP", Context.MODE_PRIVATE)
    sharedPref.edit().clear().apply()
  }

  companion object {
    const val NAME = "NativeLocalStorage"
  }
}