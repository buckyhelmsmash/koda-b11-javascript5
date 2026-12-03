# Count max, min, average

```mermaid
flowchart TD
    A([START]) --> B[/Input array numbers/]
    B --> C[max = numbers 0]
    C --> D[min = numbers 0]
    D --> E[sum = 0]
    E --> F[i = 0]
    F --> G{i < numbers length?}
    G -- Yes --> H{numbers i > max?}
    H -- Yes --> I[max = numbers i]
    H -- No --> J{numbers i < min?}
    I --> J
    J -- Yes --> K[min = numbers i]
    J -- No --> L[sum = sum + numbers i]
    K --> L
    L --> M[i = i + 1]
    M --> G
    G -- No --> N[avg = sum / numbers length]
    N --> O([END])
```
