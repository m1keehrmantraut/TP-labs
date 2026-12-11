package by.bsu.fpmi.shapearea;

public final class ShapeCalculator {
    public enum ShapeType {
        CIRCLE("Круг"),
        RECTANGLE("Прямоугольник"),
        TRIANGLE("Треугольник (по 3 сторонам)"),
        TRAPEZOID("Трапеция"),
        RHOMBUS("Ромб (по диагоналям)");

        private final String displayName;

        ShapeType(String displayName) {
            this.displayName = displayName;
        }

        @Override
        public String toString() {
            return displayName;
        }
    }

    private ShapeCalculator() {}

    private static void requirePositive(double value, String name) {
        if (Double.isNaN(value) || Double.isInfinite(value) || value <= 0.0) {
            throw new IllegalArgumentException(
                    "Недопустимый ввод: параметр «" + name + "» должен быть больше 0.");
        }
    }

    public static double circleArea(double radius) {
        requirePositive(radius, "Радиус");
        return Math.PI * radius * radius;
    }

    public static double rectangleArea(double width, double height) {
        requirePositive(width, "Ширина");
        requirePositive(height, "Высота");
        return width * height;
    }

    public static double triangleArea(double a, double b, double c) {
        requirePositive(a, "Сторона a");
        requirePositive(b, "Сторона b");
        requirePositive(c, "Сторона c");
        if (a + b <= c || a + c <= b || b + c <= a) {
            throw new IllegalArgumentException(
                    "Недопустимый треугольник: сумма любых двух сторон должна быть больше третьей.");
        }
        double p = (a + b + c) / 2.0;
        return Math.sqrt(p * (p - a) * (p - b) * (p - c));
    }

    public static double trapezoidArea(double baseA, double baseB, double height) {
        requirePositive(baseA, "Основание a");
        requirePositive(baseB, "Основание b");
        requirePositive(height, "Высота");
        return 0.5 * (baseA + baseB) * height;
    }

    public static double rhombusArea(double d1, double d2) {
        requirePositive(d1, "Диагональ d1");
        requirePositive(d2, "Диагональ d2");
        return 0.5 * d1 * d2;
    }
}
