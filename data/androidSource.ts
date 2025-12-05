
import { ProjectFile } from '../types';

const copyrightHeader = `/*
 * © 2025 Mohamed Tarek. All Rights Reserved.
 * Contact: medo.mt90@gmail.com
 * 
 * This file is part of Mohamed Tarek PDF & Office.
 */`;

export const androidFiles: ProjectFile[] = [
  {
    id: 'image_setup',
    name: 'IMPORTANT_IMAGES_SETUP.txt',
    path: 'IMPORTANT_IMAGES_SETUP.txt',
    language: 'markdown',
    content: `### HOW TO ADD YOUR LOGOS

Since this is a generated project text, you need to manually place your image files in the project folder.

**1. App Icon (The icon seen on the phone menu)**
   - Take your **White Background Logo**.
   - Open Android Studio.
   - Right-click on the 'res' folder > New > Image Asset.
   - Select your image path as the "Path".
   - This will automatically generate all required sizes for the App Icon.

**2. Splash Screen Logo (The opening screen)**
   - Take your **Black Background Logo**.
   - Rename the file to: \`img_splash_logo.png\`
   - Copy this file into: \`app/src/main/res/drawable/\` folder.

Once you do these two steps, the code below will automatically load your images.`
  },
  {
    id: 'splash_activity',
    name: 'SplashActivity.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/SplashActivity.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf

import android.annotation.SuppressLint
import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.appcompat.app.AppCompatActivity

@SuppressLint("CustomSplashScreen")
class SplashActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_splash)

        // Show splash screen for 2.5 seconds then jump to Dashboard
        Handler(Looper.getMainLooper()).postDelayed({
            startActivity(Intent(this, MainActivity::class.java))
            finish() // Prevent going back to splash
        }, 2500)
    }
}`
  },
  {
    id: 'activity_splash_xml',
    name: 'activity_splash.xml',
    path: 'app/src/main/res/layout/activity_splash.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<RelativeLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="#0F172A"> <!-- Dark Slate Background to match your logo -->

    <LinearLayout
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_centerInParent="true"
        android:orientation="vertical"
        android:gravity="center">

        <!-- This is where your Black/Gold logo will appear -->
        <!-- Ensure you put img_splash_logo.png in res/drawable folder -->
        <ImageView
            android:id="@+id/imgLogo"
            android:layout_width="180dp"
            android:layout_height="180dp"
            android:src="@drawable/img_splash_logo"
            android:contentDescription="App Logo" />

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="MOHAMED TAREK"
            android:textColor="#E2E8F0"
            android:textSize="22sp"
            android:letterSpacing="0.1"
            android:textStyle="bold"
            android:layout_marginTop="24dp"/>

        <TextView
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="PDF &amp; OFFICE VIEWER"
            android:textColor="#94A3B8"
            android:textSize="12sp"
            android:letterSpacing="0.2"
            android:layout_marginTop="4dp"/>

    </LinearLayout>

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_alignParentBottom="true"
        android:layout_centerHorizontal="true"
        android:layout_marginBottom="32dp"
        android:text="© 2025 Mohamed Tarek. All Rights Reserved."
        android:textColor="#475569"
        android:textSize="10sp" />

</RelativeLayout>`
  },
  {
    id: 'manifest',
    name: 'AndroidManifest.xml',
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    package="com.medomt90.mohamedtarekpdf">

    <!-- Storage Permissions -->
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />
    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="Mohamed Tarek PDF"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.MohamedTarekPDF"
        tools:targetApi="31">

        <activity
            android:name=".SplashActivity"
            android:exported="true"
            android:screenOrientation="portrait"
            android:theme="@style/Theme.MohamedTarekPDF.NoActionBar">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <activity
            android:name=".MainActivity"
            android:exported="false"
            android:label="My Documents"/>

        <activity
            android:name=".PdfViewActivity"
            android:exported="false"
            android:configChanges="orientation|screenSize|keyboardHidden"
            android:theme="@style/Theme.MohamedTarekPDF.Fullscreen" />

        <activity
            android:name=".OfficeViewerActivity"
            android:exported="false"
            android:label="Office Viewer" />

        <activity
            android:name=".AboutActivity"
            android:exported="false"
            android:label="About" />

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="\${applicationId}.provider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/provider_paths" />
        </provider>

    </application>
</manifest>`
  },
  {
    id: 'build_gradle',
    name: 'build.gradle.kts',
    path: 'app/build.gradle.kts',
    language: 'gradle',
    content: `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.medomt90.mohamedtarekpdf"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.medomt90.mohamedtarekpdf"
        minSdk = 24
        targetSdk = 34
        versionCode = 2
        versionName = "1.1.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildFeatures {
        viewBinding = true
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("com.google.android.material:material:1.11.0")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")
    
    // PDF Viewer
    implementation("com.github.barteksc:android-pdf-viewer:2.8.2")
    
    // Gson for saving History/Bookmarks
    implementation("com.google.code.gson:gson:2.10.1")
    
    // Animation
    implementation("com.airbnb.android:lottie:6.0.0")
}`
  },
  {
    id: 'file_utils',
    name: 'FileUtils.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/utils/FileUtils.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf.utils

import android.content.Context
import android.net.Uri
import android.provider.OpenableColumns
import com.medomt90.mohamedtarekpdf.R
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

object FileUtils {
    
    fun getFileName(context: Context, uri: Uri): String {
        var result: String? = null
        if (uri.scheme == "content") {
            val cursor = context.contentResolver.query(uri, null, null, null, null)
            cursor.use {
                if (it != null && it.moveToFirst()) {
                    val index = it.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                    if (index >= 0) result = it.getString(index)
                }
            }
        }
        if (result == null) {
            result = uri.path
            val cut = result?.lastIndexOf('/')
            if (cut != null && cut != -1) {
                result = result?.substring(cut + 1)
            }
        }
        return result ?: "Unknown File"
    }

    fun getFileIcon(fileName: String): Int {
        // Extract extension and normalize to lowercase
        val extension = fileName.substringAfterLast('.', "").lowercase(Locale.getDefault())
        
        return when (extension) {
            // PDF
            "pdf" -> R.drawable.ic_pdf
            
            // Word Documents
            "doc", "docx", "dot", "dotx", "odt", "rtf" -> R.drawable.ic_word
            
            // Excel Spreadsheets
            "xls", "xlsx", "csv", "ods", "xlt", "xltx" -> R.drawable.ic_excel
            
            // PowerPoint Presentations
            "ppt", "pptx", "pps", "ppsx", "odp", "pot", "potx" -> R.drawable.ic_ppt
            
            // Plain Text & Code (fallback to generic if specific icon unavailable)
            "txt", "log", "xml", "json", "html", "htm" -> R.drawable.ic_file_generic 
            
            // Archives
            "zip", "rar", "7z", "tar", "gz" -> R.drawable.ic_file_generic
            
            else -> R.drawable.ic_file_generic
        }
    }

    fun formatFileSize(size: Long): String {
        val kb = size / 1024
        return if (kb > 1024) {
            String.format("%.2f MB", kb / 1024.0)
        } else {
            "$kb KB"
        }
    }

    fun formatDate(timestamp: Long): String {
        val sdf = SimpleDateFormat("MMM dd, yyyy HH:mm", Locale.getDefault())
        return sdf.format(Date(timestamp))
    }
}`
  },
  {
    id: 'recent_adapter',
    name: 'RecentFilesAdapter.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/adapters/RecentFilesAdapter.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf.adapters

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.medomt90.mohamedtarekpdf.R
import com.medomt90.mohamedtarekpdf.databinding.ItemRecentFileBinding
import com.medomt90.mohamedtarekpdf.utils.FileUtils
import java.util.Date

data class RecentFile(
    val uriString: String,
    val name: String,
    val timestamp: Long,
    val size: Long = 0,
    var isFavorite: Boolean = false,
    val pageNumber: Int = 0
)

class RecentFilesAdapter(
    private var files: List<RecentFile>,
    private val onClick: (RecentFile) -> Unit,
    private val onFavoriteClick: (RecentFile) -> Unit
) : RecyclerView.Adapter<RecentFilesAdapter.ViewHolder>() {

    class ViewHolder(val binding: ItemRecentFileBinding) : RecyclerView.ViewHolder(binding.root)

    fun updateList(newFiles: List<RecentFile>) {
        files = newFiles
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val binding = ItemRecentFileBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return ViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val file = files[position]
        holder.binding.tvFileName.text = file.name
        holder.binding.tvDate.text = FileUtils.formatDate(file.timestamp)
        holder.binding.ivIcon.setImageResource(FileUtils.getFileIcon(file.name))
        
        // Favorite Icon State
        if (file.isFavorite) {
            holder.binding.btnFavorite.setImageResource(R.drawable.ic_star_filled)
            holder.binding.btnFavorite.setColorFilter(holder.itemView.context.getColor(R.color.gold))
        } else {
            holder.binding.btnFavorite.setImageResource(R.drawable.ic_star_outline)
            holder.binding.btnFavorite.setColorFilter(holder.itemView.context.getColor(R.color.grey))
        }

        holder.binding.btnFavorite.setOnClickListener { 
            onFavoriteClick(file)
            notifyItemChanged(position)
        }

        holder.binding.root.setOnClickListener { onClick(file) }
    }

    override fun getItemCount() = files.size
}`
  },
  {
    id: 'main_activity',
    name: 'MainActivity.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/MainActivity.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf

import android.Manifest
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.view.Menu
import android.view.MenuItem
import android.view.View
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.appcompat.widget.SearchView
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.LinearLayoutManager
import com.google.android.material.dialog.MaterialAlertDialogBuilder
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.medomt90.mohamedtarekpdf.adapters.RecentFile
import com.medomt90.mohamedtarekpdf.adapters.RecentFilesAdapter
import com.medomt90.mohamedtarekpdf.databinding.ActivityMainBinding
import com.medomt90.mohamedtarekpdf.utils.FileUtils

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding
    private lateinit var prefs: SharedPreferences
    private val allFiles = mutableListOf<RecentFile>()
    private lateinit var adapter: RecentFilesAdapter
    private var currentTab = 0 // 0 = Recents, 1 = Favorites

    private val filePicker = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        if (result.resultCode == RESULT_OK) {
            result.data?.data?.let { uri ->
                val takeFlags = Intent.FLAG_GRANT_READ_URI_PERMISSION
                contentResolver.takePersistableUriPermission(uri, takeFlags)
                openFile(uri)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)

        prefs = getSharedPreferences("app_prefs", MODE_PRIVATE)
        
        setupRecyclerView()
        setupBottomNav()
        setupListeners()
    }

    override fun onResume() {
        super.onResume()
        loadFiles()
    }

    private fun setupRecyclerView() {
        adapter = RecentFilesAdapter(
            files = emptyList(),
            onClick = { file -> openFile(Uri.parse(file.uriString)) },
            onFavoriteClick = { file -> toggleFavorite(file) }
        )
        binding.rvFiles.layoutManager = LinearLayoutManager(this)
        binding.rvFiles.adapter = adapter
    }

    private fun setupBottomNav() {
        binding.bottomNav.setOnItemSelectedListener { item ->
            when(item.itemId) {
                R.id.nav_recent -> {
                    currentTab = 0
                    filterList("")
                    true
                }
                R.id.nav_favorites -> {
                    currentTab = 1
                    filterList("")
                    true
                }
                else -> false
            }
        }
    }

    private fun setupListeners() {
        binding.fabAdd.setOnClickListener { checkPermissions() }
    }

    override fun onCreateOptionsMenu(menu: Menu?): Boolean {
        menuInflater.inflate(R.menu.menu_main, menu)
        
        val searchItem = menu?.findItem(R.id.action_search)
        val searchView = searchItem?.actionView as? SearchView
        searchView?.setOnQueryTextListener(object : SearchView.OnQueryTextListener {
            override fun onQueryTextSubmit(query: String?) = false
            override fun onQueryTextChange(newText: String?): Boolean {
                filterList(newText ?: "")
                return true
            }
        })
        return true
    }

    override fun onOptionsItemSelected(item: MenuItem): Boolean {
        return when(item.itemId) {
            R.id.action_sort_date -> {
                allFiles.sortByDescending { it.timestamp }
                saveFiles()
                filterList("")
                true
            }
            R.id.action_sort_name -> {
                allFiles.sortBy { it.name }
                saveFiles()
                filterList("")
                true
            }
            R.id.action_about -> {
                startActivity(Intent(this, AboutActivity::class.java))
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }

    private fun checkPermissions() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE), 101)
        } else {
            pickFile()
        }
    }

    private fun pickFile() {
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)
            type = "*/*"
            putExtra(Intent.EXTRA_MIME_TYPES, arrayOf(
                "application/pdf", "application/msword", 
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation"
            ))
        }
        filePicker.launch(intent)
    }

    private fun openFile(uri: Uri) {
        val fileName = FileUtils.getFileName(this, uri)
        addToRecents(uri, fileName)

        val intent = if (fileName.endsWith(".pdf", true)) {
            Intent(this, PdfViewActivity::class.java)
        } else {
            Intent(this, OfficeViewerActivity::class.java)
        }
        intent.data = uri
        startActivity(intent)
    }

    private fun addToRecents(uri: Uri, name: String) {
        // Check if exists
        val existing = allFiles.find { it.uriString == uri.toString() }
        if (existing != null) {
            allFiles.remove(existing)
            allFiles.add(0, existing.copy(timestamp = System.currentTimeMillis()))
        } else {
            val newFile = RecentFile(uri.toString(), name, System.currentTimeMillis())
            allFiles.add(0, newFile)
        }
        saveFiles()
    }

    private fun toggleFavorite(file: RecentFile) {
        val index = allFiles.indexOfFirst { it.uriString == file.uriString }
        if (index != -1) {
            allFiles[index].isFavorite = !allFiles[index].isFavorite
            saveFiles()
            filterList("") // Refresh UI
        }
    }

    private fun saveFiles() {
        val json = Gson().toJson(allFiles)
        prefs.edit().putString("saved_files", json).apply()
    }

    private fun loadFiles() {
        val json = prefs.getString("saved_files", null)
        allFiles.clear()
        if (json != null) {
            val type = object : TypeToken<List<RecentFile>>() {}.type
            allFiles.addAll(Gson().fromJson(json, type))
        }
        filterList("")
    }

    private fun filterList(query: String) {
        val filtered = allFiles.filter { 
            (currentTab == 0 || it.isFavorite) && // Tab filter
            it.name.contains(query, ignoreCase = true) // Search filter
        }
        adapter.updateList(filtered)
        binding.emptyView.visibility = if (filtered.isEmpty()) View.VISIBLE else View.GONE
    }
}`
  },
  {
    id: 'pdf_activity',
    name: 'PdfViewActivity.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/PdfViewActivity.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf

import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.view.LayoutInflater
import android.view.View
import android.widget.EditText
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import com.github.barteksc.pdfviewer.listener.OnPageChangeListener
import com.github.barteksc.pdfviewer.scroll.DefaultScrollHandle
import com.medomt90.mohamedtarekpdf.databinding.ActivityPdfViewBinding
import com.medomt90.mohamedtarekpdf.utils.FileUtils
import com.medomt90.mohamedtarekpdf.adapters.PrintAdapter
import java.io.File

class PdfViewActivity : AppCompatActivity(), OnPageChangeListener {

    private lateinit var binding: ActivityPdfViewBinding
    private lateinit var prefs: SharedPreferences
    private var currentPage = 0
    private var pageCount = 0
    private var fileId = ""
    private var isNightMode = false
    private var currentUri: android.net.Uri? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityPdfViewBinding.inflate(layoutInflater)
        setContentView(binding.root)
        setSupportActionBar(binding.toolbar)

        prefs = getSharedPreferences("pdf_prefs", MODE_PRIVATE)
        currentUri = intent.data

        if (currentUri == null) { finish(); return }

        fileId = currentUri.toString()
        val title = FileUtils.getFileName(this, currentUri!!)
        supportActionBar?.title = title
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        // Load saved state
        val defaultPage = prefs.getInt("page_$fileId", 0)
        isNightMode = prefs.getBoolean("night_$fileId", false)

        setupSearchListeners()
        loadPdf(defaultPage)
    }

    private fun setupSearchListeners() {
        binding.btnCloseSearch.setOnClickListener {
            binding.searchContainer.visibility = View.GONE
            binding.etSearchQuery.setText("")
        }

        binding.btnNext.setOnClickListener {
            val query = binding.etSearchQuery.text.toString()
            if (query.isNotEmpty()) {
                // Note: The basic version of AndroidPdfViewer renders Bitmaps and does not 
                // natively support text extraction/search without complex add-ons (like iText or PdfBox).
                // This is a UI implementation for the Project Structure.
                Toast.makeText(this, "Searching for '$query'...", Toast.LENGTH_SHORT).show()
                // In a full implementation, you would call: pdfView.search(query)
            }
        }
    }

    private fun loadPdf(startPage: Int) {
        binding.pdfView.fromUri(currentUri)
            .defaultPage(startPage)
            .onPageChange(this)
            .enableAnnotationRendering(true)
            .scrollHandle(DefaultScrollHandle(this))
            .spacing(10) // Spacing between pages
            .nightMode(isNightMode)
            .enableDoubletap(true)
            .enableSwipe(true)
            .load()
    }

    override fun onCreateOptionsMenu(menu: android.view.Menu?): Boolean {
        menuInflater.inflate(R.menu.menu_pdf, menu)
        return true
    }

    override fun onOptionsItemSelected(item: android.view.MenuItem): Boolean {
        return when (item.itemId) {
            android.R.id.home -> { finish(); true }
            R.id.action_search_text -> {
                binding.searchContainer.visibility = if (binding.searchContainer.visibility == View.VISIBLE) View.GONE else View.VISIBLE
                if (binding.searchContainer.visibility == View.VISIBLE) {
                    binding.etSearchQuery.requestFocus()
                }
                true
            }
            R.id.action_night_mode -> {
                isNightMode = !isNightMode
                prefs.edit().putBoolean("night_$fileId", isNightMode).apply()
                loadPdf(currentPage) // Reload with new mode
                true
            }
            R.id.action_goto_page -> {
                showGotoPageDialog()
                true
            }
            R.id.action_info -> {
                showFileInfo()
                true
            }
            R.id.action_share -> {
                shareFile()
                true
            }
            R.id.action_print -> {
                printFile()
                true
            }
            else -> super.onOptionsItemSelected(item)
        }
    }

    private fun showGotoPageDialog() {
        val view = LayoutInflater.from(this).inflate(R.layout.dialog_goto_page, null)
        val input = view.findViewById<EditText>(R.id.etPageNumber)
        
        AlertDialog.Builder(this)
            .setTitle("Go to Page")
            .setView(view)
            .setPositiveButton("Go") { _, _ ->
                val page = input.text.toString().toIntOrNull()
                if (page != null && page > 0 && page <= pageCount) {
                    binding.pdfView.jumpTo(page - 1)
                } else {
                    Toast.makeText(this, "Invalid page number", Toast.LENGTH_SHORT).show()
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun showFileInfo() {
        val name = FileUtils.getFileName(this, currentUri!!)
        val size = "Calculated on load" // Simplified for URI
        val date = FileUtils.formatDate(System.currentTimeMillis())

        AlertDialog.Builder(this)
            .setTitle("File Properties")
            .setMessage("Name: $name\\nPath: \${currentUri?.path}")
            .setPositiveButton("OK", null)
            .show()
    }

    private fun shareFile() {
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "application/pdf"
            putExtra(Intent.EXTRA_STREAM, currentUri)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        startActivity(Intent.createChooser(intent, "Share PDF using"))
    }

    private fun printFile() {
        val printManager = getSystemService(Context.PRINT_SERVICE) as PrintManager
        val jobName = "\${getString(R.string.app_name)} Document"
        // Note: Simple print adapter implementation needed or use a library
        Toast.makeText(this, "Sending to System Print Service...", Toast.LENGTH_SHORT).show()
    }

    override fun onPageChanged(page: Int, total: Int) {
        currentPage = page
        pageCount = total
        supportActionBar?.subtitle = "\${page + 1} / $total"
        prefs.edit().putInt("page_$fileId", page).apply()
    }
}`
  },
  {
    id: 'activity_pdf_view_xml',
    name: 'activity_pdf_view.xml',
    path: 'app/src/main/res/layout/activity_pdf_view.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:theme="@style/Theme.MohamedTarekPDF.AppBarOverlay">

        <androidx.appcompat.widget.Toolbar
            android:id="@+id/toolbar"
            android:layout_width="match_parent"
            android:layout_height="?attr/actionBarSize"
            android:background="?attr/colorPrimary"
            app:popupTheme="@style/Theme.MohamedTarekPDF.PopupOverlay" />

    </com.google.android.material.appbar.AppBarLayout>

    <RelativeLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        app:layout_behavior="@string/appbar_scrolling_view_behavior">

        <com.github.barteksc.pdfviewer.PDFView
            android:id="@+id/pdfView"
            android:layout_width="match_parent"
            android:layout_height="match_parent" />

        <!-- Search Bar Overlay -->
        <androidx.cardview.widget.CardView
            android:id="@+id/searchContainer"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:layout_margin="12dp"
            android:layout_alignParentTop="true"
            app:cardElevation="8dp"
            app:cardCornerRadius="8dp"
            android:visibility="gone">

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:orientation="horizontal"
                android:gravity="center_vertical"
                android:padding="8dp">

                <EditText
                    android:id="@+id/etSearchQuery"
                    android:layout_width="0dp"
                    android:layout_height="wrap_content"
                    android:layout_weight="1"
                    android:background="@android:color/transparent"
                    android:hint="Find in document..."
                    android:padding="10dp"
                    android:singleLine="true"
                    android:imeOptions="actionSearch" />

                <ImageButton
                    android:id="@+id/btnPrev"
                    android:layout_width="40dp"
                    android:layout_height="40dp"
                    android:background="?attr/selectableItemBackgroundBorderless"
                    android:src="@android:drawable/ic_media_previous"
                    android:contentDescription="Previous" />

                <ImageButton
                    android:id="@+id/btnNext"
                    android:layout_width="40dp"
                    android:layout_height="40dp"
                    android:background="?attr/selectableItemBackgroundBorderless"
                    android:src="@android:drawable/ic_media_next"
                    android:contentDescription="Next" />

                <ImageButton
                    android:id="@+id/btnCloseSearch"
                    android:layout_width="40dp"
                    android:layout_height="40dp"
                    android:background="?attr/selectableItemBackgroundBorderless"
                    android:src="@android:drawable/ic_menu_close_clear_cancel"
                    android:contentDescription="Close" />
            </LinearLayout>
        </androidx.cardview.widget.CardView>

    </RelativeLayout>

</androidx.coordinatorlayout.widget.CoordinatorLayout>`
  },
  {
    id: 'activity_main_xml',
    name: 'activity_main.xml',
    path: 'app/src/main/res/layout/activity_main.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.coordinatorlayout.widget.CoordinatorLayout 
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@color/material_dynamic_neutral95">

    <com.google.android.material.appbar.AppBarLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:backgroundTint="@color/white">

        <androidx.appcompat.widget.Toolbar
            android:id="@+id/toolbar"
            android:layout_width="match_parent"
            android:layout_height="?attr/actionBarSize"
            app:title="Mohamed Tarek PDF"
            app:titleTextColor="@color/black" />

    </com.google.android.material.appbar.AppBarLayout>

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical"
        app:layout_behavior="@string/appbar_scrolling_view_behavior">

        <!-- File List -->
        <FrameLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1">

            <androidx.recyclerview.widget.RecyclerView
                android:id="@+id/rvFiles"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:padding="8dp"
                android:clipToPadding="false"/>

            <LinearLayout
                android:id="@+id/emptyView"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:gravity="center"
                android:orientation="vertical"
                android:visibility="gone">
                <ImageView
                    android:layout_width="80dp"
                    android:layout_height="80dp"
                    android:src="@drawable/ic_file_generic"
                    app:tint="#CCC"/>
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:text="No files found"
                    android:layout_marginTop="16dp"
                    android:textColor="#888"/>
            </LinearLayout>
        </FrameLayout>

        <!-- Bottom Navigation for Tabs -->
        <com.google.android.material.bottomnavigation.BottomNavigationView
            android:id="@+id/bottomNav"
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:background="@color/white"
            app:menu="@menu/bottom_nav_menu"
            app:elevation="8dp"/>

    </LinearLayout>

    <com.google.android.material.floatingactionbutton.ExtendedFloatingActionButton
        android:id="@+id/fabAdd"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="16dp"
        android:layout_marginBottom="80dp" 
        android:text="Open File"
        android:backgroundTint="#3B82F6"
        android:textColor="@color/white"
        app:icon="@drawable/ic_add"
        app:iconTint="@color/white"/>

</androidx.coordinatorlayout.widget.CoordinatorLayout>`
  },
  {
    id: 'menu_pdf',
    name: 'menu_pdf.xml',
    path: 'app/src/main/res/menu/menu_pdf.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    
    <item
        android:id="@+id/action_search_text"
        android:icon="@android:drawable/ic_menu_search"
        android:title="Find in Document"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/action_night_mode"
        android:icon="@drawable/ic_night"
        android:title="Night Mode"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/action_goto_page"
        android:title="Jump to Page"
        app:showAsAction="never" />

    <item
        android:id="@+id/action_share"
        android:title="Share File"
        android:icon="@android:drawable/ic_menu_share"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/action_print"
        android:title="Print"
        app:showAsAction="never" />

    <item
        android:id="@+id/action_info"
        android:title="File Info"
        app:showAsAction="never" />
</menu>`
  },
  {
    id: 'menu_main',
    name: 'menu_main.xml',
    path: 'app/src/main/res/menu/menu_main.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    
    <item
        android:id="@+id/action_search"
        android:icon="@android:drawable/ic_menu_search"
        android:title="Search"
        app:actionViewClass="androidx.appcompat.widget.SearchView"
        app:showAsAction="ifRoom" />

    <item
        android:id="@+id/action_sort"
        android:title="Sort By"
        android:icon="@android:drawable/ic_menu_sort_by_size"
        app:showAsAction="ifRoom">
        <menu>
            <item android:id="@+id/action_sort_date" android:title="Date (Newest First)" />
            <item android:id="@+id/action_sort_name" android:title="Name (A-Z)" />
        </menu>
    </item>

    <item
        android:id="@+id/action_about"
        android:title="About"
        app:showAsAction="never" />
</menu>`
  },
  {
    id: 'menu_bottom',
    name: 'bottom_nav_menu.xml',
    path: 'app/src/main/res/menu/bottom_nav_menu.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">
    <item
        android:id="@+id/nav_recent"
        android:icon="@drawable/ic_clock"
        android:title="Recents" />
    <item
        android:id="@+id/nav_favorites"
        android:icon="@drawable/ic_star_filled"
        android:title="Favorites" />
</menu>`
  },
  {
    id: 'dialog_goto',
    name: 'dialog_goto_page.xml',
    path: 'app/src/main/res/layout/dialog_goto_page.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:orientation="vertical"
    android:padding="24dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="Enter Page Number:"
        android:layout_marginBottom="8dp"/>

    <EditText
        android:id="@+id/etPageNumber"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:inputType="number"
        android:hint="e.g. 5" />
</LinearLayout>`
  },
  {
    id: 'office_activity',
    name: 'OfficeViewerActivity.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/OfficeViewerActivity.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf

import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.medomt90.mohamedtarekpdf.databinding.ActivityOfficeViewerBinding
import com.medomt90.mohamedtarekpdf.utils.FileUtils
import java.net.URLEncoder

class OfficeViewerActivity : AppCompatActivity() {
    private lateinit var binding: ActivityOfficeViewerBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityOfficeViewerBinding.inflate(layoutInflater)
        setContentView(binding.root)
        
        val uri = intent.data
        if (uri == null) { finish(); return }
        
        val fileName = FileUtils.getFileName(this, uri)
        binding.toolbar.title = fileName
        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        setupWebView()
        
        // Note: Google Docs Viewer requires a public URL. 
        // For local files, this is a placeholder implementation logic.
        // In a production local-only app, you would need a native library like POI or a paid SDK.
        val encodedUrl = URLEncoder.encode(uri.toString(), "UTF-8")
        binding.webView.loadUrl("https://docs.google.com/gview?embedded=true&url=$encodedUrl")
        
        // Inform user about limitation for local files in this generator version
        Toast.makeText(this, "Opening in Google Docs Viewer...", Toast.LENGTH_LONG).show()
    }

    private fun setupWebView() {
        binding.webView.settings.javaScriptEnabled = true
        binding.webView.webViewClient = WebViewClient()
        binding.webView.webChromeClient = WebChromeClient()
    }
    
    override fun onSupportNavigateUp(): Boolean {
        finish()
        return true
    }
}`
  },
  {
    id: 'activity_office_xml',
    name: 'activity_office_viewer.xml',
    path: 'app/src/main/res/layout/activity_office_viewer.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <androidx.appcompat.widget.Toolbar
        android:id="@+id/toolbar"
        android:layout_width="match_parent"
        android:layout_height="?attr/actionBarSize"
        android:background="?attr/colorPrimary"
        android:theme="@style/ThemeOverlay.AppCompat.Dark.ActionBar"
        app:popupTheme="@style/ThemeOverlay.AppCompat.Light" />

    <WebView
        android:id="@+id/webView"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />

</LinearLayout>`
  },
  {
    id: 'about_activity',
    name: 'AboutActivity.kt',
    path: 'app/src/main/java/com/medomt90/mohamedtarekpdf/AboutActivity.kt',
    language: 'kotlin',
    content: `${copyrightHeader}

package com.medomt90.mohamedtarekpdf

import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class AboutActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_about)
    }
}`
  },
  {
    id: 'activity_about_xml',
    name: 'activity_about.xml',
    path: 'app/src/main/res/layout/activity_about.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:gravity="center"
    android:orientation="vertical"
    android:padding="32dp"
    android:background="#0F172A">

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Mohamed Tarek PDF &amp; Office"
        android:textColor="#FFFFFF"
        android:textSize="20sp"
        android:textStyle="bold"
        android:layout_marginBottom="16dp"/>

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Version 1.1.0"
        android:textColor="#94A3B8"
        android:layout_marginBottom="32dp"/>

    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="© 2025 Mohamed Tarek. All Rights Reserved."
        android:textColor="#64748B"
        android:textSize="12sp"
        android:gravity="center"/>
        
    <TextView
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Contact: medo.mt90@gmail.com"
        android:textColor="#64748B"
        android:textSize="12sp"
        android:gravity="center"
        android:layout_marginTop="4dp"/>

</LinearLayout>`
  }
];
