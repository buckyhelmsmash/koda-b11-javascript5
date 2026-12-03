# findMax

```mermaid
flowchart TD
    A([Start]) --> B[/Input array arr/]
    B --> C[max = arr 0]
    C --> D{i = 1}
    D --> E{i < arr length?}
    E -- No --> H[/Output max/]
    E -- Yes --> F{arr i > max?}
    F -- Yes --> G[max = arr i]
    G --> I[i = i + 1]
    F -- No --> I
    I --> E
    H --> J([End])
```


# findMin

```mermaid
flowchart TD
    A([Start]) --> B[/Input array arr/]
    B --> C[min = arr 0]
    C --> D{i = 1}
    D --> E{i < arr length?}
    E -- No --> H[/Output min/]
    E -- Yes --> F{arr i < min?}
    F -- Yes --> G[min = arr i]
    G --> I[i = i + 1]
    F -- No --> I
    I --> E
    H --> J([End])
```

# findAverage

```mermaid
flowchart TD
    A([Start]) --> B[/Input array arr/]
    B --> E[sum = 0]
    E --> F{i = 0}
    F --> G{i < arr length?}
    G -- Yes --> H[sum = sum + arr i]
    H --> I[i = i + 1]
    I --> G
    G -- No --> J[avg = sum / arr length]
    J --> K[/Output avg/]
    K --> L([End])
```
