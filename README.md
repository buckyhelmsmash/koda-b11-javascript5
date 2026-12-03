# Count Max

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


# Count Min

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
