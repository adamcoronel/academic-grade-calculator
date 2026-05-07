# Academic Grade Calculator

A lightweight client-side weighted academic grade calculator built with plain HTML, CSS, and JavaScript.

## Features

- **Live calculations** -- scores update instantly as you type, no submit button needed
- **Per-row percentages** -- see the percentage for each individual grade item
- **Per-category scores** -- each category shows its running total
- **Overall weighted grade** -- displays your final percentage and letter grade in the summary bar
- **Add / remove categories** -- create custom categories (e.g. Discussion Posts, Quizzes) or remove ones that don't apply to your course
- **Add / remove rows** -- add or delete grade items within any category
- **Fully accessible** -- semantic HTML, proper ARIA labels, and screen reader-friendly live regions

## How Weights Work

Each category has a weight expressed as a percentage. The overall grade is calculated as a weighted average across all categories that have entered using the following formula:

```
Overall = Σ (category_score × category_weight) / Σ category_weights
```

## Letter Grade Scale

The final grade is given based off the following table:

| Grade | Range     |
|-------|-----------|
| A     | 93 – 100% |
| A−    | 90 – 92%  |
| B+    | 87 – 89%  |
| B     | 83 – 86%  |
| B−    | 80 – 82%  |
| C+    | 77 – 79%  |
| C     | 73 – 76%  |
| C−    | 70 – 72%  |
| D+    | 67 – 69%  |
| D     | 60 – 66%  |
| F     | Below 60% |

## Contributing
 
Contributions are welcome! If you have an idea for an improvement or find a bug:
 
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes following the [Conventional Commits](https://www.conventionalcommits.org) specification (see below)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

### Commit Messages
 
This project uses [Conventional Commits](https://www.conventionalcommits.org). Please format your commit messages as:
 
```
<type>: <short description>
 
[optional body]
```
 
Common types:
 
| Type       | When to use                                        |
|------------|----------------------------------------------------|
| `feat`     | A new feature                                      |
| `fix`      | A bug fix                                          |
| `docs`     | Documentation changes only                         |
| `style`    | Formatting or CSS changes, no logic change         |
| `refactor` | Code restructuring without adding features or fixes|
| `chore`    | Maintenance tasks (e.g. updating the README)       |
 
Examples:
 
```
feat: add ability to export grades as CSV
fix: correct weighted average when category weight is zero
docs: update contributing guidelines
style: adjust summary bar padding on mobile
```
 
Please keep contributions focused on simplicity. this project intentionally has no build tools or frameworks.
 
## License
 
MIT License - see [LICENSE](LICENSE) for details.
