
from ultralytics import YOLO
import cv2

model = YOLO("yolo26n.pt")
cap = cv2.VideoCapture(1)

# Detect common traffic vehicles
vehicle_classes = [2, 3, 5, 7]

while True:
    ret, frame = cap.read()

    if not ret:
        print("Camera not working!")
        break

    results = model(
        frame,
        conf=0.20,
        classes=vehicle_classes,
        verbose=False
    )

    annotated_frame = results[0].plot()

    count = len(results[0].boxes)
    cv2.putText(
        annotated_frame,
        f"Vehicles Detected: {count}",
        (20, 40),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        (0, 255, 0),
        2
    )

    cv2.imshow("TrafficVision - Vehicle Detection", annotated_frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()