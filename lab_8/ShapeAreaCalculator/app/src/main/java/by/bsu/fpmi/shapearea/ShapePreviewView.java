package by.bsu.fpmi.shapearea;

import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Path;
import android.util.AttributeSet;
import android.view.View;

public class ShapePreviewView extends View {
    private ShapeCalculator.ShapeType shapeType = ShapeCalculator.ShapeType.CIRCLE;
    private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Paint strokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);

    public ShapePreviewView(Context context, AttributeSet attrs) {
        super(context, attrs);
        fillPaint.setColor(Color.parseColor("#DBEAFE"));
        fillPaint.setStyle(Paint.Style.FILL);
        strokePaint.setColor(Color.parseColor("#1D4ED8"));
        strokePaint.setStyle(Paint.Style.STROKE);
        strokePaint.setStrokeWidth(6f);
    }

    public void setShapeType(ShapeCalculator.ShapeType shapeType) {
        this.shapeType = shapeType;
        invalidate();
    }

    @Override
    protected void onDraw(Canvas canvas) {
        super.onDraw(canvas);
        float w = getWidth();
        float h = getHeight();
        float cx = w / 2f;
        float cy = h / 2f;
        float size = Math.min(w, h) * 0.36f;

        Path path = new Path();
        switch (shapeType) {
            case CIRCLE:
                canvas.drawCircle(cx, cy, size, fillPaint);
                canvas.drawCircle(cx, cy, size, strokePaint);
                break;
            case RECTANGLE:
                canvas.drawRect(cx - size * 1.25f, cy - size * 0.75f,
                        cx + size * 1.25f, cy + size * 0.75f, fillPaint);
                canvas.drawRect(cx - size * 1.25f, cy - size * 0.75f,
                        cx + size * 1.25f, cy + size * 0.75f, strokePaint);
                break;
            case TRIANGLE:
                path.moveTo(cx, cy - size);
                path.lineTo(cx - size * 1.15f, cy + size * 0.85f);
                path.lineTo(cx + size * 1.15f, cy + size * 0.85f);
                path.close();
                canvas.drawPath(path, fillPaint);
                canvas.drawPath(path, strokePaint);
                break;
            case TRAPEZOID:
                path.moveTo(cx - size * 0.7f, cy - size * 0.7f);
                path.lineTo(cx + size * 0.7f, cy - size * 0.7f);
                path.lineTo(cx + size * 1.25f, cy + size * 0.75f);
                path.lineTo(cx - size * 1.25f, cy + size * 0.75f);
                path.close();
                canvas.drawPath(path, fillPaint);
                canvas.drawPath(path, strokePaint);
                break;
            case RHOMBUS:
                path.moveTo(cx, cy - size);
                path.lineTo(cx + size * 1.15f, cy);
                path.lineTo(cx, cy + size);
                path.lineTo(cx - size * 1.15f, cy);
                path.close();
                canvas.drawPath(path, fillPaint);
                canvas.drawPath(path, strokePaint);
                break;
        }
    }
}
