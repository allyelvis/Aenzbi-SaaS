package com.aenzbi.pos;

import android.os.Bundle;
import androidx.appcompat.app.AppCompatActivity;
import com.google.firebase.database.*;

public class MainActivity extends AppCompatActivity {

 DatabaseReference db;

 @Override
 protected void onCreate(Bundle savedInstanceState) {
  super.onCreate(savedInstanceState);

  db = FirebaseDatabase.getInstance().getReference("sales");

  String id = db.push().getKey();
  db.child(id).setValue("sale");
 }
}
