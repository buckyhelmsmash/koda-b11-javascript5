# Count max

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
