package by.bsu.fpmi.shapearea;

import android.os.Bundle;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.ListView;
import androidx.appcompat.app.AppCompatActivity;

import java.util.ArrayList;

public class HistoryActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_history);

        ListView listView = findViewById(R.id.historyListView);
        Button btnBack = findViewById(R.id.btnBack);

        ArrayList<String> items = getIntent().getStringArrayListExtra(MainActivity.EXTRA_HISTORY);
        if (items == null || items.isEmpty()) {
            items = new ArrayList<>();
            items.add("История вычислений пока пуста.");
        }

        ArrayAdapter<String> adapter = new ArrayAdapter<>(
                this, android.R.layout.simple_list_item_1, items);
        listView.setAdapter(adapter);

        btnBack.setOnClickListener(v -> finish());
    }
}
