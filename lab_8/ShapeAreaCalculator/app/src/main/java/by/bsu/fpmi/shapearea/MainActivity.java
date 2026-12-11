package by.bsu.fpmi.shapearea;

import android.content.Intent;
import android.os.Bundle;
import android.view.GestureDetector;
import android.view.MotionEvent;
import android.view.View;
import android.view.animation.AlphaAnimation;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.RadioButton;
import android.widget.Spinner;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;

import java.util.ArrayList;
import java.util.Locale;

public class MainActivity extends AppCompatActivity {
    public static final String EXTRA_HISTORY = "extra_history";

    private Spinner spinnerShape;
    private EditText inputA, inputB, inputC;
    private RadioButton radioCm, radioM;
    private TextView textResult, textFormula;
    private ShapePreviewView previewView;
    private GestureDetector gestureDetector;

    private final ArrayList<String> history = new ArrayList<>();
    private ShapeCalculator.ShapeType currentShape = ShapeCalculator.ShapeType.CIRCLE;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        spinnerShape = findViewById(R.id.spinnerShape);
        inputA = findViewById(R.id.inputA);
        inputB = findViewById(R.id.inputB);
        inputC = findViewById(R.id.inputC);
        radioCm = findViewById(R.id.radioCm);
        radioM = findViewById(R.id.radioM);
        textResult = findViewById(R.id.textResult);
        textFormula = findViewById(R.id.textFormula);
        previewView = findViewById(R.id.shapePreview);

        Button btnCalc = findViewById(R.id.btnCalc);
        Button btnClear = findViewById(R.id.btnClear);
        Button btnHistory = findViewById(R.id.btnHistory);

        ArrayAdapter<ShapeCalculator.ShapeType> adapter = new ArrayAdapter<>(
                this, android.R.layout.simple_spinner_dropdown_item, ShapeCalculator.ShapeType.values());
        spinnerShape.setAdapter(adapter);

        spinnerShape.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(AdapterView<?> parent, View view, int pos, long id) {
                currentShape = ShapeCalculator.ShapeType.values()[pos];
                updateInputsForShape(currentShape);
            }

            @Override
            public void onNothingSelected(AdapterView<?> parent) {}
        });

        btnCalc.setOnClickListener(v -> calculate());
        btnClear.setOnClickListener(v -> clearInputs());
        btnHistory.setOnClickListener(v -> openHistory());

        // Жест свайпа влево/вправо: переключение фигуры или переход к истории
        gestureDetector = new GestureDetector(this, new GestureDetector.SimpleOnGestureListener() {
            private static final int SWIPE_THRESHOLD = 120;
            private static final int SWIPE_VELOCITY_THRESHOLD = 120;

            @Override
            public boolean onFling(MotionEvent e1, MotionEvent e2, float vx, float vy) {
                if (e1 == null || e2 == null) return false;
                float dx = e2.getX() - e1.getX();
                if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(vx) > SWIPE_VELOCITY_THRESHOLD) {
                    int idx = spinnerShape.getSelectedItemPosition();
                    int total = ShapeCalculator.ShapeType.values().length;
                    if (dx < 0) {
                        spinnerShape.setSelection((idx + 1) % total);
                    } else {
                        spinnerShape.setSelection((idx - 1 + total) % total);
                    }
                    return true;
                }
                return false;
            }
        });
    }

    @Override
    public boolean onTouchEvent(MotionEvent event) {
        return gestureDetector.onTouchEvent(event) || super.onTouchEvent(event);
    }

    private void updateInputsForShape(ShapeCalculator.ShapeType shape) {
        previewView.setShapeType(shape);
        inputB.setVisibility(View.VISIBLE);
        inputC.setVisibility(View.GONE);
        switch (shape) {
            case CIRCLE:
                inputA.setHint("Радиус r");
                inputB.setVisibility(View.GONE);
                textFormula.setText("Формула: S = π · r²");
                break;
            case RECTANGLE:
                inputA.setHint("Ширина a");
                inputB.setHint("Высота b");
                textFormula.setText("Формула: S = a · b");
                break;
            case TRIANGLE:
                inputA.setHint("Сторона a");
                inputB.setHint("Сторона b");
                inputC.setHint("Сторона c");
                inputC.setVisibility(View.VISIBLE);
                textFormula.setText("Формула Герона: S = √(p(p-a)(p-b)(p-c))");
                break;
            case TRAPEZOID:
                inputA.setHint("Основание a");
                inputB.setHint("Основание b");
                inputC.setHint("Высота h");
                inputC.setVisibility(View.VISIBLE);
                textFormula.setText("Формула: S = ((a + b) / 2) · h");
                break;
            case RHOMBUS:
                inputA.setHint("Диагональ d1");
                inputB.setHint("Диагональ d2");
                textFormula.setText("Формула: S = (d1 · d2) / 2");
                break;
        }
    }

    private double parseField(EditText et) {
        String s = et.getText().toString().trim().replace(',', '.');
        if (s.isEmpty()) {
            throw new IllegalArgumentException("Заполните все видимые поля.");
        }
        return Double.parseDouble(s);
    }

    private void calculate() {
        try {
            double area;
            switch (currentShape) {
                case CIRCLE:
                    area = ShapeCalculator.circleArea(parseField(inputA));
                    break;
                case RECTANGLE:
                    area = ShapeCalculator.rectangleArea(parseField(inputA), parseField(inputB));
                    break;
                case TRIANGLE:
                    area = ShapeCalculator.triangleArea(parseField(inputA), parseField(inputB), parseField(inputC));
                    break;
                case TRAPEZOID:
                    area = ShapeCalculator.trapezoidArea(parseField(inputA), parseField(inputB), parseField(inputC));
                    break;
                case RHOMBUS:
                    area = ShapeCalculator.rhombusArea(parseField(inputA), parseField(inputB));
                    break;
                default:
                    throw new IllegalStateException("Неизвестная фигура");
            }
            String unit = radioM.isChecked() ? "м²" : "см²";
            String resultStr = String.format(Locale.US, "%s: %.3f %s", currentShape.toString(), area, unit);
            textResult.setText("Площадь: " + String.format(Locale.US, "%.3f %s", area, unit));
            history.add(0, resultStr);

            AlphaAnimation anim = new AlphaAnimation(0.2f, 1.0f);
            anim.setDuration(350);
            textResult.startAnimation(anim);
        } catch (IllegalArgumentException ex) {
            textResult.setText("Ошибка: " + ex.getMessage());
        }
    }

    private void clearInputs() {
        inputA.setText("");
        inputB.setText("");
        inputC.setText("");
        textResult.setText("Введите параметры и нажмите «Вычислить»");
    }

    private void openHistory() {
        Intent intent = new Intent(this, HistoryActivity.class);
        intent.putStringArrayListExtra(EXTRA_HISTORY, history);
        startActivity(intent);
        overridePendingTransition(android.R.anim.slide_in_left, android.R.anim.slide_out_right);
    }
}
