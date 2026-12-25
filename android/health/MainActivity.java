package com.donut4u.health;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.DownloadListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;

/* Shows the live book, so content updates arrive without a new APK */
public class MainActivity extends Activity {
  private static final String HOME = "https://poppo143143-bit.github.io/Health-and-fitness/";
  private WebView web;
  private TextToSpeech voice;
  private View video;
  private ValueCallback<Uri[]> picking;
  private WebChromeClient.CustomViewCallback videoDone;

  @Override
  protected void onCreate(Bundle state) {
    super.onCreate(state);
    voice = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
      public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS) voice.setLanguage(Locale.US);
      }
    });
    web = new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setMediaPlaybackRequiresUserGesture(false);
    web.addJavascriptInterface(new Voice(), "AndroidVoice");
    web.setWebViewClient(new WebViewClient() {
      @Override
      public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        String url = request.getUrl().toString();
        if (!request.isForMainFrame() || (url.startsWith(HOME) && !url.endsWith(".png"))) return false;
        outside(request.getUrl());
        return true;
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      /* lets the user choose songs from the phone */
      @Override
      public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
        if (picking != null) picking.onReceiveValue(null);
        picking = callback;
        Intent intent = params.createIntent();
        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        try {
          startActivityForResult(intent, 1);
        } catch (Exception e) {
          picking = null;
          return false;
        }
        return true;
      }

      @Override
      public void onShowCustomView(View view, CustomViewCallback callback) {
        video = view;
        videoDone = callback;
        ((ViewGroup) getWindow().getDecorView()).addView(view);
      }

      @Override
      public void onHideCustomView() {
        closeVideo();
      }
    });
    web.setDownloadListener(new DownloadListener() {
      public void onDownloadStart(String url, String agent, String disposition, String type, long length) {
        outside(Uri.parse(url));
      }
    });
    setContentView(web);
    web.loadUrl(HOME);
  }

  @Override
  protected void onActivityResult(int request, int result, Intent data) {
    if (request != 1 || picking == null) return;
    Uri[] chosen = null;
    if (result == RESULT_OK && data != null) {
      ClipData many = data.getClipData();
      if (many != null) {
        chosen = new Uri[many.getItemCount()];
        for (int i = 0; i < chosen.length; i++) chosen[i] = many.getItemAt(i).getUri();
      } else if (data.getData() != null) {
        chosen = new Uri[] {data.getData()};
      }
    }
    picking.onReceiveValue(chosen);
    picking = null;
  }

  private void outside(Uri uri) {
    try {
      startActivity(new Intent(Intent.ACTION_VIEW, uri));
    } catch (Exception e) {
      /* no app can open this link */
    }
  }

  private void closeVideo() {
    if (video == null) return;
    ((ViewGroup) getWindow().getDecorView()).removeView(video);
    video = null;
    videoDone.onCustomViewHidden();
  }

  /* back button turns one page back */
  @Override
  public void onBackPressed() {
    if (video != null) {
      closeVideo();
      return;
    }
    web.evaluateJavascript("typeof cur!=='undefined'&&cur>0?(go(cur-1),true):false", new ValueCallback<String>() {
      public void onReceiveValue(String turned) {
        if (!"true".equals(turned)) finish();
      }
    });
  }

  @Override
  protected void onPause() {
    super.onPause();
    voice.stop();
    web.onPause();
  }

  @Override
  protected void onResume() {
    super.onResume();
    web.onResume();
  }

  @Override
  protected void onDestroy() {
    voice.shutdown();
    web.destroy();
    super.onDestroy();
  }

  private class Voice {
    @JavascriptInterface
    public void speak(String text) {
      voice.speak(text, TextToSpeech.QUEUE_ADD, null, "say");
    }

    @JavascriptInterface
    public void stop() {
      voice.stop();
    }

    @JavascriptInterface
    public boolean speaking() {
      return voice.isSpeaking();
    }
  }
}
