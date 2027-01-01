import type { ExamQuestion } from '../types';

export const QUESTIONS_PART_1: ExamQuestion[] = [
  {
    id: 1,
    topicId: 'numbers-bounds',
    title: 'Критерий различия действительных чисел',
    kind: 'proof',
    textbookRef: 'Теорема 1.1, п. 1, стр. 5–7',
    statement: String.raw`Пусть $\alpha, \beta \in \mathbb{R}$ — два действительных числа, а $\alpha_k, \beta_k$ — их приближения по недостатку порядка $k \in \mathbb{N}_0$. Для выполнения строгого неравенства $\alpha < \beta$ необходимо и достаточно существование такого индекса $k \in \mathbb{N}_0$, что выполняется неравенство
$$\alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k. \qquad (1.1)$$`,
    fullProof: String.raw`**Необходимость.** Дано $\alpha < \beta$. По определению 1.4 это означает, что $\alpha_n \leqslant \beta_n$ для всех $n \geqslant 0$ и при этом $\alpha \neq \beta$.

Если бы для всех $n \in \mathbb{N}_0$ выполнялось $\alpha_n = \beta_n$, то мы получили бы $|\alpha_n - \beta_n| = 0 \leqslant 10^{-n}$ для всех $n$, то есть $\alpha = \beta$ — противоречие. Поэтому существует индекс $i \in \mathbb{N}_0$, при котором $\alpha_i < \beta_i$.

Пусть $i$ — наименьшее значение такого индекса. По свойствам 3 и 4 приближений по недостатку (стр. 5):
$$\alpha_n = \beta_n \quad \forall n < i; \qquad \alpha_n < \beta_n \quad \forall n \geqslant i.$$
При этом для любого $n \geqslant i$ выполняется $\alpha_n + 10^{-n} \leqslant \beta_n$ (так как $\alpha_n$ и $\beta_n$ — целые кратные $10^{-n}$).

Возможны два случая для $n = i$:
- Если $\alpha_i + 2 \cdot 10^{-i} \leqslant \beta_i$, то искомое число $k = i$.
- Если $\alpha_i + 10^{-i} = \beta_i$, перейдём к приближениям порядка $i + 1$. Если $\alpha_{i+1} + 2 \cdot 10^{-(i+1)} \leqslant \beta_{i+1}$, то $k = i + 1$. Иначе $\alpha_{i+1} + 10^{-(i+1)} = \beta_{i+1}$, переходим к $i + 2$ и т. д.

На некотором шаге $k \geqslant i$ неравенство (1.1) должно выполниться. В противном случае для всех $j < i$ было бы $|\alpha_j - \beta_j| = 0 \leqslant 10^{-j}$, а для всех $j \geqslant i$ было бы $|\alpha_j - \beta_j| = 10^{-j} \leqslant 10^{-j}$, то есть по определению 1.3 $\alpha = \beta$ — противоречие.

**Достаточность.** Пусть для некоторого $k \in \mathbb{N}_0$ выполняется $\alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k$.

Сначала убедимся, что $\alpha \neq \beta$: при равенстве $\alpha = \beta$ по определению 1.3 должно быть $|\alpha_k - \beta_k| \leqslant 10^{-k}$, но из (1.1) следует $\beta_k - \alpha_k \geqslant 2 \cdot 10^{-k} > 10^{-k}$ — противоречие.

Теперь докажем, что $\alpha_n \leqslant \beta_n$ для всех $n \geqslant 0$. Предположим противное: нашёлся номер $m \geqslant 0$, при котором $\alpha_m > \beta_m$. Ясно, что $m \neq k$.

1) Пусть $m < k$. По свойству 4 приближений по недостатку из $\beta_m < \alpha_m$ следует $\beta_m + 10^{-m} \leqslant \alpha_m$. По свойствам 1 и 2:
$$\alpha_{m+1} \geqslant \alpha_m \geqslant \beta_m + 10^{-m} > \beta_{m+1}.$$
Повторяя рассуждение для $m+1, m+2, \dots$, получим $\alpha_k > \beta_k$, что противоречит (1.1).

2) Пусть $m > k$. Из (1.1) имеем $\beta_k > \alpha_k$. Применяя рассуждение первого случая (поменяв $\alpha$ и $\beta$ местами), получим $\beta_{k+1} > \alpha_{k+1}, \beta_{k+2} > \alpha_{k+2}, \dots$, и в итоге $\beta_m > \alpha_m$ — противоречие.

Итак, $\alpha_n \leqslant \beta_n$ для всех $n \geqslant 0$ и $\alpha \neq \beta$, следовательно, $\alpha < \beta$. $\square$`,
    shortProof: String.raw`1. **($\Rightarrow$)** Из $\alpha < \beta$ следует $\alpha_n \leqslant \beta_n$ и $\alpha \neq \beta$. Найдётся наименьший $i$, где $\alpha_i < \beta_i$ (тогда $\alpha_n = \beta_n$ при $n < i$ и $\alpha_n + 10^{-n} \leqslant \beta_n$ при $n \geqslant i$). Если бы для всех $n \geqslant i$ выполнялось равенство $\alpha_n + 10^{-n} = \beta_n$, то $|\alpha_n - \beta_n| \leqslant 10^{-n}$ для всех $n$, откуда $\alpha = \beta$ — противоречие. Значит, для некоторого $k \geqslant i$ имеем $\alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k$.
2. **($\Leftarrow$)** Из (1.1) сразу $\alpha \neq \beta$ (нарушается $|\alpha_k - \beta_k| \leqslant 10^{-k}$). Если бы $\alpha_m > \beta_m$: при $m < k$ по свойствам приближений $\alpha_{m+1} \geqslant \alpha_m \geqslant \beta_m + 10^{-m} > \beta_{m+1} \Rightarrow \dots \Rightarrow \alpha_k > \beta_k$ (противоречие с (1.1)); при $m > k$ из $\beta_k > \alpha_k$ так же получаем $\beta_m > \alpha_m$ (противоречие). Значит $\alpha_n \leqslant \beta_n$ $\forall n$ и $\alpha < \beta$.`,
    extraNote: String.raw`**Замечание 1.2 (стр. 7):** неравенство (1.1) нельзя заменить более слабым $\alpha_k + 10^{-k} \leqslant \beta_k$, так как $\alpha$ и $\beta$ могут быть двумя записями одной конечной десятичной дроби (например, $0{,}500\dots$ и $0{,}499\dots$), которые равны. **Замечание 1.3 (стр. 7):** из (1.1) вытекает неравенство для порядка $k+1$ (см. правку снизу).`,
    errata: [
      {
        id: 'q1-e1',
        location: 'Стр. 7, доказательство необходимости',
        severity: 'typo',
        text: 'В учебнике написано: «в противном случае имеет место $|\\alpha_i - \\beta_i| \\leqslant 10^{-i}$ для любого $i \\in \\mathbb{N}_0$».',
        correction: 'Буква $i$ уже была занята фиксированным наименьшим индексом с $\\alpha_i < \\beta_i$. Корректно использовать другой индекс: $|\\alpha_j - \\beta_j| \\leqslant 10^{-j}$ для любого $j \\in \\mathbb{N}_0$ (при $j < i$ разность равна $0$, при $j \\geqslant i$ равна $10^{-j}$).',
      },
      {
        id: 'q1-e2',
        location: 'Стр. 7, Замечание 1.3',
        severity: 'error',
        text: 'Указано нестрогое неравенство $\\alpha_{k+1} + 10 \\cdot 10^{-(k+1)} \\leqslant \\beta_{k+1}$.',
        correction: 'Поскольку $\\alpha_{k+1} < \\alpha_k + 10^{-k} = \\alpha_k + 10 \\cdot 10^{-(k+1)}$ (строгое неравенство из свойства 2) и $\\beta_{k+1} \\geqslant \\beta_k$, из (1.1) следует даже более сильное **строгое** неравенство: $\\alpha_{k+1} + 10 \\cdot 10^{-(k+1)} < \\beta_{k+1}$.',
      },
    ],
  },
  {
    id: 2,
    topicId: 'numbers-bounds',
    title: 'Теорема о плотности множества действительных чисел',
    kind: 'proof',
    textbookRef: 'Теорема 1.2, п. 1, стр. 8',
    statement: String.raw`Если $\alpha, \beta \in \mathbb{R}$ и $\alpha < \beta$, то существует рациональное число $r \in \mathbb{Q}$, удовлетворяющее неравенствам
$$\alpha < r < \beta.$$`,
    fullProof: String.raw`Поскольку $\alpha < \beta$, по критерию различия действительных чисел (теорема 1.1) найдётся индекс $k \in \mathbb{N}_0$ такой, что
$$\alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k,$$
где $\alpha_k, \beta_k$ — приближения по недостатку порядка $k$.

Построим рациональное число
$$r = \alpha_k + 10^{-k} + 5 \cdot 10^{-(k+1)}.$$
Очевидно, что $r \in \mathbb{Q}$ как конечная десятичная дробь с $k+1$ знаками после запятой.

1. **Докажем, что $\alpha < r$.**
Заметим, что для приближения по недостатку порядка $k+1$ числа $r$ имеем $r_{k+1} = r$ (если $r \geqslant 0$, то $r_{k+1} = r$; если $r < 0$, то для представления с нулями в периоде $r_{k+1} = r - 10^{-(k+1)}$). В любом случае $r - 10^{-(k+1)} \leqslant r_{k+1}$.
Используя свойство 2 приближений по недостатку ($\alpha_{k+1} < \alpha_k + 10^{-k}$), получаем цепочку неравенств:
$$\alpha_{k+1} + 2 \cdot 10^{-(k+1)} < \alpha_k + 10^{-k} + 2 \cdot 10^{-(k+1)} < \alpha_k + 10^{-k} + 4 \cdot 10^{-(k+1)} = r - 10^{-(k+1)} \leqslant r_{k+1}.$$
По критерию различия чисел (теорема 1.1) отсюда следует $\alpha < r$.

2. **Докажем, что $r < \beta$.**
Учитывая, что $r_{k+1} \leqslant r$ и $\beta_k \leqslant \beta_{k+1}$ (свойство 1), имеем:
$$r_{k+1} + 2 \cdot 10^{-(k+1)} \leqslant r + 2 \cdot 10^{-(k+1)} = \alpha_k + 10^{-k} + 7 \cdot 10^{-(k+1)} < \alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k \leqslant \beta_{k+1}.$$
(Здесь использовано, что $10^{-k} + 7 \cdot 10^{-(k+1)} = 17 \cdot 10^{-(k+1)} < 20 \cdot 10^{-(k+1)} = 2 \cdot 10^{-k}$.)
По критерию различия чисел отсюда следует $r < \beta$.

Таким образом, $\alpha < r < \beta$. $\square$`,
    shortProof: String.raw`По критерию различия чисел $\exists k \in \mathbb{N}_0: \alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k$. Берём рациональное число $r = \alpha_k + 10^{-k} + 5 \cdot 10^{-(k+1)}$.
1. $\alpha_{k+1} + 2 \cdot 10^{-(k+1)} < \alpha_k + 10^{-k} + 2 \cdot 10^{-(k+1)} < r - 10^{-(k+1)} \leqslant r_{k+1} \Rightarrow \alpha < r$.
2. $r_{k+1} + 2 \cdot 10^{-(k+1)} \leqslant r + 2 \cdot 10^{-(k+1)} = \alpha_k + 17 \cdot 10^{-(k+1)} < \alpha_k + 2 \cdot 10^{-k} \leqslant \beta_k \leqslant \beta_{k+1} \Rightarrow r < \beta$.
Оба вывода — по критерию различия чисел (теорема 1.1).`,
    extraNote: String.raw`Заметьте, почему в доказательстве использовано $r - 10^{-(k+1)} \leqslant r_{k+1}$: для отрицательной конечной десятичной дроби $r = -a_0,a_1\dots a_{k+1}(0)$ по определению 1.1 приближение по недостатку равно $r_{k+1} = r - 10^{-(k+1)}$ (а не $r$), поэтому оценка $r - 10^{-(k+1)} \leqslant r_{k+1} \leqslant r$ работает одновременно для всех знаков $r$!`,
  },
  {
    id: 3,
    topicId: 'numbers-bounds',
    title: 'Несчетность множества действительных чисел',
    kind: 'proof',
    textbookRef: 'В учебнике Левакова (ч. 1, 2024) отсутствует',
    statement: String.raw`Множество действительных чисел $\mathbb{R}$ (и даже интервал $(0, 1)$ или отрезок $[0, 1]$) является **несчётным**, т. е. его нельзя занумеровать натуральными числами (не существует биекции между $\mathbb{N}$ и $\mathbb{R}$).`,
    fullProof: String.raw`Достаточно доказать несчётность множества $[0, 1] \subset \mathbb{R}$ (так как любое подмножество счётного множества не более чем счётно). Применим **диагональный метод Кантора**, используя запись действительных чисел в виде бесконечных десятичных дробей из п. 1 учебника (стр. 4–6).

Предположим противное: множество $[0, 1]$ счётно. Тогда все его элементы можно перечислить в виде последовательности:
$$x_1 = 0{,}a_{11}a_{12}a_{13}\dots a_{1n}\dots$$
$$x_2 = 0{,}a_{21}a_{22}a_{23}\dots a_{2n}\dots$$
$$\dots$$
$$x_n = 0{,}a_{n1}a_{n2}a_{n3}\dots a_{nn}\dots$$
$$\dots$$
где $a_{ij} \in \{0, 1, \dots, 9\}$ (для однозначности записи конечные дроби записываем только с нулём в периоде, а не с девяткой в периоде; см. замечание 1.1, стр. 6).

Построим действительное число $y = 0{,}b_1 b_2 b_3 \dots b_n \dots \in [0, 1]$ по следующему правилу: для каждого $n \in \mathbb{N}$ выберем цифру $b_n \in \{1, 2, \dots, 8\}$ так, чтобы $b_n \neq a_{nn}$. Например:
$$b_n = \begin{cases} 1, & \text{если } a_{nn} \neq 1, \\ 2, & \text{если } a_{nn} = 1. \end{cases}$$

Поскольку в десятичной записи числа $y$ присутствуют только цифры $1$ и $2$:
1. $y$ лежит в интервале $(0, 1) \subset [0, 1]$;
2. число $y$ **не имеет** другого десятичного представления (оно не является конечной десятичной дробью, так как нет ни нулей, ни девяток в периоде).

Следовательно, для любого $n \in \mathbb{N}$ число $y$ отличается от числа $x_n$ в $n$-м знаке после запятой ($b_n \neq a_{nn}$), и притом $|b_n - a_{nn}| \geqslant 1$. Так как $y$ не может совпадать с $x_n$ как два представления одной дроби (нет ни $0$, ни $9$ в записи $y$), имеем $y \neq x_n$ для всех $n \in \mathbb{N}$.

Получено противоречие с предположением, что последовательность $(x_n)$ содержит все числа из $[0, 1]$. Значит, $[0, 1]$ и всё множество $\mathbb{R}$ несчётны. $\square$`,
    shortProof: String.raw`Докажем несчётность $[0,1]$ (диагональный метод Кантора). Допустим, все числа из $[0,1]$ занумерованы: $x_n = 0{,}a_{n1}a_{n2}\dots a_{nn}\dots$ ($n\in\mathbb{N}$). Построим $y = 0{,}b_1 b_2\dots b_n\dots$, где $b_n = 1$, если $a_{nn} \neq 1$, и $b_n = 2$, если $a_{nn} = 1$. Так как $b_n \notin \{0, 9\}$, запись $y$ единственна (нет двойственности $0{,}\dots(0) = 0{,}\dots(9)$). Но при каждом $n$ имеем $b_n \neq a_{nn}$, значит $y \neq x_n$ $\forall n\in\mathbb{N}$. Противоречие: $y \in (0,1)$, но не попал в список.`,
    extraNote: String.raw`Почему важно выбирать $b_n \in \{1, 2\}$ (избегая $0$ и $9$)? По замечанию 1.1 учебника (стр. 6), конечные дроби допускают две записи (с $0$ и с $9$ в периоде). Например, $0{,}5000\dots = 0{,}4999\dots$ различаются во всех знаках, но как действительные числа равны! Выбор цифр только из $\{1, 2\}$ полностью исключает эту ситуацию (даже без ссылки на каноничность записи $x_n$).`,
    errata: [
      {
        id: 'q3-e1',
        location: 'Весь учебник Левакова (ч. 1, 2024)',
        severity: 'omission',
        text: 'Теорема о несчётности $\\mathbb{R}$ входит в экзаменационный список вопросов (вопрос 3), но в первой части пособия Левакова, Васьковского, Новичковой (2024) она отсутствует.',
        correction: 'Приведённое выше доказательство опирается непосредственно на представление действительных чисел бесконечными десятичными дробями и замечание 1.1 из п. 1 учебника (стр. 4–6).',
      },
    ],
  },
  {
    id: 4,
    topicId: 'numbers-bounds',
    title: 'Теорема о гранях',
    kind: 'proof',
    textbookRef: 'Теорема 2.1, п. 2, стр. 9–13',
    statement: String.raw`**Определение 2.1 (стр. 9).** Точной верхней гранью (супремумом) $\sup X$ множества $X \subset \mathbb{R}$ называют наименьшую из верхних граней множества $X$, т. е. такое число $\beta \in \mathbb{R}$, что:
1) $\forall x \in X \Rightarrow x \leqslant \beta$;
2) $\forall \gamma < \beta\ \exists \bar{x} \in X : \bar{x} > \gamma$.

**Определение 2.2 (стр. 9).** Точной нижней гранью (инфимумом) $\inf X$ называется наибольшая из нижних граней: $\forall x \in X \Rightarrow x \geqslant \alpha$ и $\forall \gamma > \alpha\ \exists \bar{x} \in X : \bar{x} < \gamma$.

**Теорема 2.1 (о гранях).** Любое непустое ограниченное сверху множество $X \subset \mathbb{R}$ имеет точную верхнюю грань, а любое непустое ограниченное снизу множество $X$ — точную нижнюю грань.`,
    fullProof: String.raw`Докажем существование $\sup X$ для непустого ограниченного сверху множества $X \subset \mathbb{R}$. Возможны два случая: 1) $X$ содержит неотрицательные элементы; 2) все элементы $X$ отрицательны.

**Случай 1: в $X$ есть неотрицательные элементы.**
Отбросим из $X$ все отрицательные элементы (на верхние грани и супремум это не влияет, так как оставшееся множество непусто и содержит числа $\geqslant 0$). Оставшееся множество снова обозначим $X$.

Так как $X$ ограничено сверху, множество целых частей $\{[x] : x \in X\} \subset \mathbb{N}_0$ ограничено сверху, поэтому имеет максимальный элемент $b_0 \in \mathbb{N}_0$. Пусть $Y = \{y \in X : [y] = b_0\}$ — подмножество чисел с целой частью $b_0$ (оно непусто, и любой элемент $X \setminus Y$ строго меньше любого элемента $Y$, поэтому $\sup X = \sup Y$).

Для каждого $n \in \mathbb{N}$ обозначим через $Y_n$ множество приближений по недостатку порядка $n$ всех чисел из $Y$. Каждое множество $Y_n$ конечно (фиксирована целая часть $b_0$ и $n$ цифр после запятой), поэтому существует $\beta_n = \max Y_n = b_0, b_1 \dots b_n$. При переходе от $n$ к $n+1$ прежние цифры не меняются (по свойству 3 и максимальности $\beta_n$), добавляется одна цифра $b_{n+1} \in \{0, \dots, 9\}$.

Построим действительное число $\beta = b_0, b_1 b_2 \dots b_n \dots$. Докажем, что $\beta = \sup Y = \sup X$:
1) Для любого $y \in Y$ и любого $n \in \mathbb{N}_0$ по построению $y_n \leqslant \max Y_n = \beta_n$, следовательно, по определению 1.4, $y \leqslant \beta$.
   (Для $x \in X \setminus Y$ имеем $[x] < b_0 \leqslant \beta$, значит $x \leqslant \beta$ для всех $x \in X$.)
2) Возьмём произвольное $\gamma < \beta$. По критерию различия чисел (теорема 1.1) найдётся индекс $k \in \mathbb{N}_0$ такой, что $\gamma_k + 2 \cdot 10^{-k} \leqslant \beta_k$. По определению $Y_k$ существует элемент $\bar{y} \in Y$, для которого $\bar{y}_k = \beta_k$. Тогда $\gamma_k + 2 \cdot 10^{-k} \leqslant \bar{y}_k$, откуда по теореме 1.1 следует $\gamma < \bar{y}$.

Значит, $\beta = \sup X$.

**Случай 2: все элементы $X$ отрицательны.**
В этом случае вместо приближений по недостатку используем **приближения по избытку**.
Сначала выделим непустое множество $Y \subset X$ элементов, у которых приближение по недостатку порядка $0$ максимально (обозначим его $\bar{b}_0 \leqslant -1$). Положим $b_0 = -\bar{b}_0 - 1 \geqslant 0$, тогда $-b_0$ — максимальное приближение по избытку порядка $0$ чисел из $Y$.

Для каждого $n \geqslant 1$ обозначим через $Y'_n$ множество приближений по избытку порядка $n$ чисел из $Y$. Оно конечно и имеет максимум $\beta'_n = -b_0, b_1 \dots b_n$ (где $b_k \in \{0, 1, \dots, 9\}$). Построим число $\beta = -b_0, b_1 \dots b_n \dots$ (если все $b_0, b_1, \dots$ равны $0$, то $\beta = 0$, и оно очевидно является супремумом $X$, так как все $x \in X$ отрицательны, а для любого $\gamma < 0$ при достаточном $k$ имеем $\gamma_k < -10^{-k} < \bar{y}'_k = 0 \Rightarrow \gamma < \bar{y}$).

Если хотя бы одна цифра $b_j \neq 0$, то $\beta < 0$, и для всех $y \in Y$ и всех $n$ верно $y'_n = y_n + 10^{-n}$, $\beta'_n = \beta_n + 10^{-n}$:
1) Из $y'_n \leqslant \beta'_n$ вычитанием $10^{-n}$ получаем $y_n \leqslant \beta_n$ $\forall n \Rightarrow y \leqslant \beta$ (и для $x \in X \setminus Y$ имеем $x < \beta$).
2) Для любого $\gamma < \beta$ по теореме 1.1 $\exists k : \gamma_k + 2 \cdot 10^{-k} \leqslant \beta_k$. Найдётся $\bar{y} \in Y$ с $\bar{y}'_k = \beta'_k$, откуда $\bar{y}_k = \beta_k$, значит $\gamma_k + 2 \cdot 10^{-k} \leqslant \bar{y}_k \Rightarrow \gamma < \bar{y}$.

Итак, $\beta = \sup X$. Доказательство для ограниченного снизу множества и $\inf X$ проводится аналогично (либо переходом к множеству $-X = \{-x : x \in X\}$, где $\inf X = -\sup(-X)$). $\square$`,
    shortProof: String.raw`Доказываем существование $\sup X$ для непустого ограниченного сверху $X$.
**Случай 1** (в $X$ есть числа $\geqslant 0$): отбрасываем отрицательные элементы. Выбираем максимальную целую часть $b_0$, оставляем $Y = \{y \in X : [y] = b_0\}$. Пошагово строим $\beta_n = \max Y_n = b_0, b_1 \dots b_n$ (где $Y_n$ — конечное множество приближений по недостатку порядка $n$ чисел из $Y$) и получаем $\beta = b_0, b_1 b_2 \dots$.
- $\forall y \in Y\ \forall n: y_n \leqslant \beta_n \Rightarrow y \leqslant \beta$.
- $\forall \gamma < \beta\ \exists k: \gamma_k + 2 \cdot 10^{-k} \leqslant \beta_k = \bar{y}_k$ для некоторого $\bar{y} \in Y \Rightarrow \gamma < \bar{y}$.
**Случай 2** (все $x \in X$ отрицательны): так же, но по приближениям по избытку $Y'_n$ ($\beta'_n = \max Y'_n = -b_0, b_1 \dots b_n$); из $y'_n = y_n + 10^{-n}$ получаем $y_n \leqslant \beta_n$ и $\bar{y}_k = \beta_k$ (отдельно проверяем случай $\beta = 0$).
Существование $\inf X$ доказывается аналогично.`,
    errata: [
      {
        id: 'q4-e1',
        location: 'Стр. 12, доказательство теоремы 2.1 (случай 2)',
        severity: 'typo',
        text: 'Написано: «существует такая последовательность цифр $b_1, \\dots, b_n, \\dots$, каждая из которых является натуральным числом от 0 до 9».',
        correction: 'Ноль не относится к натуральным числам (в п. 1 учебника $\\mathbb{N}_0 = \\mathbb{N} \\cup \\{0\\}$). Правильно: «целым числом (цифрой) от 0 до 9», т. е. $b_k \\in \\{0, 1, \\dots, 9\\}$.',
      },
      {
        id: 'q4-e2',
        location: 'Стр. 12, доказательство теоремы 2.1 (случай 2)',
        severity: 'omission',
        text: 'При записи $\\beta = -b_0,b_1\\dots b_n\\dots$ используется формула $\\beta\'_n = \\beta_n + 10^{-n}$ без оговорки случая, когда все $b_i = 0$ (например, $X = (-1, 0)$).',
        correction: 'Если $b_0 = b_1 = \\dots = 0$, то построенное число равно $0$, для которого по определениям 1.1–1.2 приближение по недостатку равно $0$, а по избытку $10^{-n}$ (а не $-0{,}0\\dots0 - 10^{-n}$ и $-0{,}0\\dots0$). Этот вырожденный случай $\\beta = 0$ нужно проверять отдельно: $\\forall y \\in X\\ y < 0$, а для $\\gamma < 0$ найдётся $k$ с $\\gamma_k \\leqslant -2\\cdot 10^{-k}$ и $\\bar{y} \\in Y$ с $\\bar{y}\'_k = 0 \\Rightarrow \\bar{y}_k = -10^{-k} > \\gamma_k + 2\\cdot 10^{-k}$ (при взятии большего $k$: $\\gamma_k \\leqslant -3\\cdot 10^{-k}$), откуда $\\gamma < \\bar{y}$.',
      },
    ],
  },
  {
    id: 5,
    topicId: 'sequences',
    title: 'Определение предела последовательности и М-лемма',
    kind: 'mixed',
    textbookRef: 'Опр. 3.1, Лемма 3.1, п. 3, стр. 21–23',
    statement: String.raw`**Определение 3.1 (предела последовательности).** Числовая последовательность $(a_n)$ называется *сходящейся*, если существует такое число $a \in \mathbb{R}$, что
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) > 0 : \forall n \in \mathbb{N},\ n \geqslant n_0(\varepsilon) \Rightarrow |a_n - a| \leqslant \varepsilon.$$
В этом случае $a$ называется *пределом* последовательности $(a_n)$; пишут $a = \lim_{n \to \infty} a_n$ или $a_n \xrightarrow[n\to\infty]{} a$. Если такого числа $a$ нет, последовательность называется *расходящейся*.

**Лемма 3.1 ($M$-лемма).** Если
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) > 0 : \forall n \in \mathbb{N},\ n \geqslant n_0(\varepsilon) \Rightarrow |a_n - a| \leqslant M\varepsilon,$$
где $M$ — некоторая положительная постоянная, не зависящая от $\varepsilon$ и $n$, то $a_n \xrightarrow[n\to\infty]{} a$.`,
    explanation: String.raw`**Как понимать определение предела:**
Геометрически запись $a_n \to a$ означает: какую бы сколь угодно узкую $\varepsilon$-окрестность $U_\varepsilon(a) = \{x \in \mathbb{R} : |x - a| \leqslant \varepsilon\}$ точки $a$ мы ни выбрали, **все члены некоторого остатка** последовательности (начиная с номера $n_0(\varepsilon)$) попадут внутрь этой окрестности.

- **Остаток последовательности** $(a_n)$ — это последовательность $a_{k+1}, a_{k+2}, \dots$, полученная удалением первых $k$ членов.
- **Бесконечно малая последовательность** — последовательность $(a_n)$, для которой $\lim_{n\to\infty} a_n = 0$.
- **Отрицание сходимости к $a$** (по правилу Де Моргана, стр. 22):
$$\exists \varepsilon_0 > 0\ \forall n \in \mathbb{N}\ \exists n_0 \geqslant n : |a_{n_0} - a| > \varepsilon_0.$$
- **Зачем нужна $M$-лемма?** При доказательстве пределов часто проще получить оценку $|a_n - a| \leqslant 2\varepsilon$ или $|a_n - a| \leqslant (M+b)\varepsilon$, чем подбирать $\varepsilon/2$ или $\varepsilon/(M+b)$ заранее. $M$-лемма позволяет сразу сделать вывод о сходимости, не подгоняя константу перед $\varepsilon$.

*Примечание о записи в учебнике:* здесь используется нестрогое неравенство $|a_n - a| \leqslant \varepsilon$ и $n_0(\varepsilon) > 0$ (вещественное или натуральное), что полностью эквивалентно определению со строгим неравенством $|a_n - a| < \varepsilon$ и $n_0(\varepsilon) \in \mathbb{N}$.`,
    fullProof: String.raw`**Доказательство $M$-леммы (Лемма 3.1).**
Возьмём произвольное $\varepsilon_1 > 0$. Так как постоянная $M > 0$ не зависит от $\varepsilon$ и $n$, можем положить
$$\varepsilon = \frac{\varepsilon_1}{M} > 0.$$
По условию леммы для этого $\varepsilon$ существует такое число $n_0\!\left(\frac{\varepsilon_1}{M}\right) > 0$, что для всех $n \in \mathbb{N}$ с $n \geqslant n_0\!\left(\frac{\varepsilon_1}{M}\right)$ выполняется
$$|a_n - a| \leqslant M\varepsilon = M \cdot \frac{\varepsilon_1}{M} = \varepsilon_1.$$
Таким образом, для любого $\varepsilon_1 > 0$ в качестве порога из определения 3.1 можно выбрать $n_1(\varepsilon_1) = n_0(\varepsilon_1 / M)$. Следовательно, $\lim_{n\to\infty} a_n = a$. $\square$`,
    shortProof: String.raw`Для произвольного $\varepsilon_1 > 0$ полагаем $\varepsilon = \varepsilon_1 / M > 0$ (так как $M > 0$ и не зависит от $\varepsilon, n$). По условию леммы при всех $n \geqslant n_0(\varepsilon_1 / M)$ имеем $|a_n - a| \leqslant M\varepsilon = \varepsilon_1$. Значит, в определении 3.1 достаточно взять порог $n_0(\varepsilon_1 / M)$, откуда $a_n \to a$.`,
  },
  {
    id: 6,
    topicId: 'sequences',
    title: 'Единственность предела и ограниченность сходящейся последовательности',
    kind: 'proof',
    textbookRef: 'Свойства 3.1 и 3.2, п. 3, стр. 23–24',
    statement: String.raw`**Свойство 3.1 (единственность предела).** Сходящаяся последовательность имеет лишь один предел.

**Свойство 3.2 (ограниченность).** Сходящаяся последовательность ограничена.`,
    fullProof: String.raw`**Доказательство свойства 3.1 (единственность предела).**
Предположим противное: последовательность $(a_n)$ имеет два различных предела $a$ и $b$ ($a \neq b$, так что $|a - b| > 0$). Введём две бесконечно малые последовательности:
$$\alpha_n = a_n - a, \qquad \beta_n = a_n - b.$$
Для любого $n \in \mathbb{N}$ по неравенству треугольника:
$$|a - b| = |(a_n - b) - (a_n - a)| = |\beta_n - \alpha_n| \leqslant |\alpha_n| + |\beta_n|.$$
Так как $\alpha_n \to 0$ и $\beta_n \to 0$, для $\varepsilon = \frac{|a - b|}{4} > 0$ найдутся номера $n'_0$ и $n''_0$ такие, что:
- при $n \geqslant n'_0$ имеем $|\alpha_n| \leqslant \frac{|a - b|}{4}$;
- при $n \geqslant n''_0$ имеем $|\beta_n| \leqslant \frac{|a - b|}{4}$.

Положим $n_0 = \max\{n'_0, n''_0\}$. Тогда при всех $n \geqslant n_0$:
$$|a - b| \leqslant |\alpha_n| + |\beta_n| \leqslant \frac{|a - b|}{4} + \frac{|a - b|}{4} = \frac{|a - b|}{2}.$$
Поделив на $|a - b| > 0$, получим $1 \leqslant \frac{1}{2}$ — противоречие. Значит, $a = b$. $\square$

**Доказательство свойства 3.2 (ограниченность).**
Пусть $a_n \to a$. Возьмём в определении предела (опр. 3.1) конкретное значение $\varepsilon = 1$. Найдётся число $n_0(1) > 0$ такое, что для всех $n \geqslant n_0(1)$ выполняется $|a_n - a| \leqslant 1$, т. е.
$$a - 1 \leqslant a_n \leqslant a + 1.$$
Значит, некоторый остаток последовательности $(a_n)$ ограничен. Добавление конечного числа первых членов сохраняет ограниченность: положим $N = [n_0(1)]$ (если $n_0(1) \geqslant 1$) и
$$M = \max\{|a_1|, |a_2|, \dots, |a_N|, |a| + 1\}.$$
Тогда $|a_n| \leqslant M$ для всех $n \in \mathbb{N}$, т. е. вся последовательность ограничена. $\square$`,
    shortProof: String.raw`**1. Единственность:** Пусть $a_n \to a$, $a_n \to b$ и $a \neq b$. Тогда $\alpha_n = a_n - a \to 0$, $\beta_n = a_n - b \to 0$. Для $\varepsilon = |a-b|/4$ при $n \geqslant n_0 = \max\{n'_0, n''_0\}$ имеем $|a-b| = |\beta_n - \alpha_n| \leqslant |\alpha_n| + |\beta_n| \leqslant |a-b|/2$ — противоречие.
**2. Ограниченность:** Берём $\varepsilon = 1$: при $n \geqslant n_0(1)$ имеем $a - 1 \leqslant a_n \leqslant a + 1$, т. е. остаток ограничен. Конечное число первых членов также ограничено, значит ограничена вся последовательность.`,
  },
  {
    id: 7,
    topicId: 'sequences',
    title: 'Сумма, произведение и частное пределов',
    kind: 'proof',
    textbookRef: 'Свойство 3.3, п. 3, стр. 24–25',
    statement: String.raw`Пусть $\lim_{n\to\infty} a_n = a$ и $\lim_{n\to\infty} b_n = b$. Тогда справедливы утверждения:
1) $\lim_{n\to\infty} (a_n + b_n) = a + b$;
2) $\lim_{n\to\infty} (a_n b_n) = ab$;
3) $\lim_{n\to\infty} \dfrac{a_n}{b_n} = \dfrac{a}{b}$ (в предположении, что $b_n \neq 0\ \forall n \in \mathbb{N}$ и $b \neq 0$).`,
    fullProof: String.raw`Возьмём произвольное $\varepsilon > 0$. По определению предела (опр. 3.1):
$$\exists n'_0(\varepsilon) > 0 : \forall n \geqslant n'_0(\varepsilon) \Rightarrow |a_n - a| \leqslant \varepsilon;$$
$$\exists n''_0(\varepsilon) > 0 : \forall n \geqslant n''_0(\varepsilon) \Rightarrow |b_n - b| \leqslant \varepsilon.$$

**1) Предел суммы.**
Для всех $n \geqslant \max\{n'_0(\varepsilon), n''_0(\varepsilon)\}$ по неравенству треугольника:
$$|(a_n + b_n) - (a + b)| = |(a_n - a) + (b_n - b)| \leqslant |a_n - a| + |b_n - b| \leqslant 2\varepsilon.$$
По $M$-лемме (лемма 3.1, с $M = 2$) получаем $\lim_{n\to\infty}(a_n + b_n) = a + b$.

**2) Предел произведения.**
По свойству 3.2 сходящиеся последовательности $(a_n)$ и $(b_n)$ ограничены, т. е. существует $M > 0$ такое, что $|a_n| \leqslant M$ и $|b_n| \leqslant M$ для всех $n \in \mathbb{N}$. Прибавляя и вычитая $a_n b$, для всех $n \geqslant \max\{n'_0(\varepsilon), n''_0(\varepsilon)\}$ имеем:
$$|a_n b_n - ab| = |a_n b_n - a_n b + a_n b - ab| \leqslant |a_n||b_n - b| + |b||a_n - a| \leqslant (M + |b|)\varepsilon.$$
(Поскольку $M + |b|$ не зависит от $\varepsilon$ и $n$ и $M + |b| > 0$, по $M$-лемме получаем $\lim_{n\to\infty}(a_n b_n) = ab$.)

**3) Предел частного.**
Сначала отделим $b_n$ от нуля: так как $b \neq 0$, возьмём $\varepsilon_0 = \frac{|b|}{2} > 0$. Найдётся номер $n''_0\!\left(\frac{|b|}{2}\right)$ такой, что при всех $n \geqslant n''_0\!\left(\frac{|b|}{2}\right)$:
$$|b_n - b| \leqslant \frac{|b|}{2} \implies \bigl||b_n| - |b|\bigr| \leqslant |b_n - b| \leqslant \frac{|b|}{2} \implies \frac{|b|}{2} \leqslant |b_n| \leqslant \frac{3|b|}{2}.$$
В частности, $\frac{1}{|b_n|} \leqslant \frac{2}{|b|}$.

Кроме того, по свойству 3.2 существует $M > 0$ такое, что $|a_n| \leqslant M$ для всех $n$. Тогда для всех $n \geqslant \max\{n'_0(\varepsilon), n''_0(\varepsilon), n''_0(|b|/2)\}$:
$$\left|\frac{a_n}{b_n} - \frac{a}{b}\right| = \left|\frac{a_n}{b_n} - \frac{a_n}{b} + \frac{a_n}{b} - \frac{a}{b}\right| \leqslant \frac{|a_n||b_n - b|}{|b||b_n|} + \frac{|a_n - a|}{|b|} \leqslant \frac{M \cdot \varepsilon}{|b| \cdot (|b|/2)} + \frac{\varepsilon}{|b|} = \left(\frac{2M}{|b|^2} + \frac{1}{|b|}\right)\varepsilon.$$
Постоянная $\frac{2M}{|b|^2} + \frac{1}{|b|} > 0$ не зависит от $\varepsilon$ и $n$. По $M$-лемме $\lim_{n\to\infty}\frac{a_n}{b_n} = \frac{a}{b}$. $\square$`,
    shortProof: String.raw`Во всех пунктах берём $\varepsilon > 0$ и пороги $n'_0(\varepsilon), n''_0(\varepsilon)$ для $|a_n - a| \leqslant \varepsilon, |b_n - b| \leqslant \varepsilon$, а в конце применяем $M$-лемму:
1. $|(a_n+b_n)-(a+b)| \leqslant |a_n-a| + |b_n-b| \leqslant 2\varepsilon$.
2. По св. 3.2 $|a_n| \leqslant M$. Тогда $|a_n b_n - ab| \leqslant |a_n||b_n - b| + |b||a_n - a| \leqslant (M + |b|)\varepsilon$.
3. При $n \geqslant n''_0(|b|/2)$ имеем $|b_n - b| \leqslant |b|/2 \Rightarrow |b_n| \geqslant |b|/2$. Тогда $\left|\frac{a_n}{b_n} - \frac{a}{b}\right| \leqslant \frac{|a_n||b_n-b|}{|b||b_n|} + \frac{|a_n-a|}{|b|} \leqslant \left(\frac{2M}{|b|^2} + \frac{1}{|b|}\right)\varepsilon$.`,
    errata: [
      {
        id: 'q7-e1',
        location: 'Стр. 25, доказательство свойства 3.3 (п. 3)',
        severity: 'typo',
        text: 'Напечатано: $\\dfrac{|b|}{2} \\leqslant |b_n| \\leqslant \\dfrac{3|b_n|}{2}$.',
        correction: 'В правой части опечатка: должно быть $\\dfrac{|b|}{2} \\leqslant |b_n| \\leqslant \\dfrac{3|b|}{2}$ (с $|b|$, а не $|b_n|$).',
      },
    ],
  },
  {
    id: 8,
    topicId: 'sequences',
    title: 'Лемма о сжатой последовательности',
    kind: 'proof',
    textbookRef: 'Свойство 3.6, п. 3, стр. 26',
    statement: String.raw`Пусть $b_n \leqslant a_n \leqslant c_n$ для всех $n \in \mathbb{N}$ (достаточно, чтобы начиная с некоторого номера) и
$$\lim_{n\to\infty} b_n = \lim_{n\to\infty} c_n = d.$$
Тогда последовательность $(a_n)$ сходится и $\lim_{n\to\infty} a_n = d$.`,
    fullProof: String.raw`Возьмём произвольное $\varepsilon > 0$. Из того, что $\lim_{n\to\infty} b_n = d$ и $\lim_{n\to\infty} c_n = d$, по определению предела (опр. 3.1) существуют числа $n'_0(\varepsilon) > 0$ и $n''_0(\varepsilon) > 0$ такие, что:
$$\forall n \in \mathbb{N},\ n \geqslant n'_0(\varepsilon) \Rightarrow d - \varepsilon \leqslant b_n \leqslant d + \varepsilon;$$
$$\forall n \in \mathbb{N},\ n \geqslant n''_0(\varepsilon) \Rightarrow d - \varepsilon \leqslant c_n \leqslant d + \varepsilon.$$

Положим $n_0(\varepsilon) = \max\{n'_0(\varepsilon), n''_0(\varepsilon)\}$. Тогда для всех $n \geqslant n_0(\varepsilon)$ с учётом условия $b_n \leqslant a_n \leqslant c_n$ получаем цепочку неравенств:
$$d - \varepsilon \leqslant b_n \leqslant a_n \leqslant c_n \leqslant d + \varepsilon,$$
т. е. $|a_n - d| \leqslant \varepsilon$.

По определению предела это означает, что $\lim_{n\to\infty} a_n = d$. $\square$`,
    shortProof: String.raw`Для произвольного $\varepsilon > 0$ при $n \geqslant n'_0(\varepsilon)$ имеем $b_n \geqslant d - \varepsilon$, а при $n \geqslant n''_0(\varepsilon)$ имеем $c_n \leqslant d + \varepsilon$. Тогда при $n \geqslant n_0(\varepsilon) = \max\{n'_0(\varepsilon), n''_0(\varepsilon)\}$ выполняется $d - \varepsilon \leqslant b_n \leqslant a_n \leqslant c_n \leqslant d + \varepsilon$, т. е. $|a_n - d| \leqslant \varepsilon$. Значит $a_n \to d$.`,
  },
  {
    id: 9,
    topicId: 'sequences',
    title: 'Сходимость монотонной ограниченной последовательности',
    kind: 'proof',
    textbookRef: 'Теорема 4.1, Замечание 4.1, п. 4, стр. 27–28',
    statement: String.raw`Каждая монотонная и ограниченная последовательность сходится.

При этом для возрастающей последовательности $(a_n)$ имеем $\lim_{n\to\infty} a_n = \sup_n a_n$, а для убывающей — $\lim_{n\to\infty} a_n = \inf_n a_n$.`,
    fullProof: String.raw`Напомним определения (стр. 27):
- $(a_n)$ называется *возрастающей*, если $a_1 \leqslant a_2 \leqslant \dots \leqslant a_n \leqslant \dots$ (*строго возрастающей* при строгих знаках $<$);
- аналогично определяются *убывающие* и *строго убывающие* последовательности; вместе они называются *монотонными*.

Докажем теорему для **возрастающей** ограниченной (достаточно: ограниченной сверху) последовательности $(a_n)$.

Множество $X = \{a_n : n \in \mathbb{N}\}$ непусто и ограничено сверху. По теореме о гранях (теорема 2.1) существует конечная точная верхняя грань
$$a = \sup\{a_n : n \in \mathbb{N}\} \in \mathbb{R}.$$

По определению точной верхней грани (опр. 2.1) выполняются два свойства:
1) $a_n \leqslant a$ для всех $n \in \mathbb{N}$;
2) для любого $\varepsilon > 0$ число $a - \varepsilon < a$ не является верхней гранью множества $X$, поэтому найдётся номер $n_\varepsilon \in \mathbb{N}$ такой, что $a_{n_\varepsilon} > a - \varepsilon$.

В силу возрастания последовательности $(a_n)$ для всех $n \geqslant n_\varepsilon$ имеем $a_n \geqslant a_{n_\varepsilon} > a - \varepsilon$.

Объединяя оба неравенства, получаем:
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) = n_\varepsilon : \forall n \geqslant n_0(\varepsilon) \Rightarrow a - \varepsilon < a_n \leqslant a < a + \varepsilon,$$
откуда $|a_n - a| \leqslant \varepsilon$. Следовательно, $\lim_{n\to\infty} a_n = a = \sup_n a_n$.

Для **убывающей** ограниченной снизу последовательности $(a_n)$ доказательство аналогично (берём $a = \inf\{a_n\}$: $a \leqslant a_n$ $\forall n$, а $\forall \varepsilon > 0\ \exists n_\varepsilon : a_{n_\varepsilon} < a + \varepsilon$, откуда при $n \geqslant n_\varepsilon$ имеем $a - \varepsilon < a \leqslant a_n < a + \varepsilon$). $\square$`,
    shortProof: String.raw`Пусть $(a_n)$ возрастает и ограничена сверху. По теореме о гранях $\exists a = \sup\{a_n\} \in \mathbb{R}$. Тогда:
1) $a_n \leqslant a$ $\forall n \in \mathbb{N}$;
2) $\forall \varepsilon > 0\ \exists n_\varepsilon \in \mathbb{N}: a_{n_\varepsilon} > a - \varepsilon$.
По возрастанию при $n \geqslant n_\varepsilon$: $a - \varepsilon < a_{n_\varepsilon} \leqslant a_n \leqslant a < a + \varepsilon$, т. е. $|a_n - a| \leqslant \varepsilon$. Значит $a_n \to a = \sup a_n$. Для убывающей ограниченной снизу аналогично $a_n \to \inf a_n$.`,
  },
  {
    id: 10,
    topicId: 'sequences',
    title: 'Существование монотонной подпоследовательности и принцип выбора',
    kind: 'proof',
    textbookRef: 'Теоремы 4.2 и 4.3, п. 4, стр. 30–32',
    statement: String.raw`**Теорема 4.2 (о выборе монотонной подпоследовательности).** Из любой числовой последовательности можно выбрать монотонную подпоследовательность.

**Теорема 4.3 (принцип выбора / теорема Больцано–Вейерштрасса).** Из любой ограниченной последовательности можно выбрать сходящуюся подпоследовательность.`,
    fullProof: String.raw`**Доказательство теоремы 4.2.**
Напомним: подпоследовательность имеет вид $a_{n_1}, a_{n_2}, \dots, a_{n_k}, \dots$, где $n_1 < n_2 < \dots < n_k < \dots$.

Для любой последовательности $(a_n)$ реализуется ровно одна из двух возможностей:
1) *каждый остаток* последовательности $(a_n)$ имеет наибольший элемент;
2) *существует остаток* последовательности, не имеющий наибольшего элемента.

**Случай 1.** Пусть $a_{n_1}$ — наибольший элемент всей последовательности (остатка начиная с $n=1$). Затем рассмотрим остаток $a_{n_1+1}, a_{n_1+2}, \dots$ и выберем в нём наибольший элемент $a_{n_2}$ (ясно, что $n_2 > n_1$). Затем выберем наибольший элемент $a_{n_3}$ в остатке $a_{n_2+1}, a_{n_2+2}, \dots$ ($n_3 > n_2$) и т. д.

Поскольку наибольший элемент остатка не меньше наибольшего элемента любого более позднего (вложенного) остатка, получаем:
$$a_{n_1} \geqslant a_{n_2} \geqslant a_{n_3} \geqslant \dots,$$
т. е. построена убывающая подпоследовательность.

**Случай 2.** Пусть остаток $a_m, a_{m+1}, \dots$ не имеет наибольшего элемента. Положим $n_1 = m$ ($a_{n_1} = a_m$). Поскольку в остатке $a_{n_1}, a_{n_1+1}, \dots$ нет наибольшего элемента, в нём найдётся член $a_{n_2} > a_{n_1}$ с $n_2 > n_1$.

Заметим, что остаток, начинающийся с $n_2$, также не имеет наибольшего элемента (иначе максимум этого остатка и конечного числа элементов $a_m, \dots, a_{n_2-1}$ дал бы наибольший элемент остатка $a_m, a_{m+1}, \dots$). Поэтому найдётся $n_3 > n_2$ такой, что $a_{n_3} > a_{n_2}$, и т. д. Получаем строго возрастающую подпоследовательность:
$$a_{n_1} < a_{n_2} < a_{n_3} < \dots. \qquad \square$$

**Доказательство теоремы 4.3 (принцип выбора).**
Пусть $(a_n)$ — ограниченная последовательность. По теореме 4.2 из неё можно выделить монотонную подпоследовательность $(a_{n_k})$. Так как все члены $(a_{n_k})$ принадлежат множеству $\{a_n : n \in \mathbb{N}\}$, она также ограничена. По теореме 4.1 (о сходимости монотонной ограниченной последовательности) подпоследовательность $(a_{n_k})$ сходится. $\square$`,
    shortProof: String.raw`**Теорема 4.2.** Возможны два случая:
1) *Каждый остаток имеет максимум*: берём $a_{n_1} = \max\{a_k : k \geqslant 1\}$, затем $a_{n_2} = \max\{a_k : k > n_1\}$, и т. д. Получаем $n_1 < n_2 < \dots$ и $a_{n_1} \geqslant a_{n_2} \geqslant \dots$ (убывающая).
2) *Есть остаток $a_m, a_{m+1}, \dots$ без максимума*: полагаем $n_1 = m$. Всякий дальнейший остаток тоже не имеет максимума, поэтому индуктивно выбираем $n_{k+1} > n_k$ с $a_{n_{k+1}} > a_{n_k}$ (строго возрастающая).

**Теорема 4.3.** По теореме 4.2 выбираем монотонную подпоследовательность $(a_{n_k})$. Она ограничена (как часть ограниченной $(a_n)$), значит по теореме 4.1 сходится.`,
  },
  {
    id: 11,
    topicId: 'sequences',
    title: 'Число e',
    kind: 'proof',
    textbookRef: 'п. 4, стр. 32–33',
    statement: String.raw`Последовательность
$$a_n = \left(1 + \frac{1}{n}\right)^n, \qquad n \in \mathbb{N},$$
строго возрастает и ограничена сверху, поэтому имеет конечный предел, который обозначают через $e$:
$$e := \lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n \approx 2{,}71828\dots$$
(число $e$ является иррациональным).`,
    fullProof: String.raw`По теореме 4.1 достаточно доказать, что последовательность $(a_n)$ возрастает и ограничена сверху.

**1. Докажем, что $a_n < a_{n+1}$ (строгое возрастание).**
Раскроем $a_n$ по формуле бинома Ньютона:
$$a_n = \left(1 + \frac{1}{n}\right)^n = 1 + C_n^1 \frac{1}{n} + C_n^2 \frac{1}{n^2} + \dots + C_n^n \frac{1}{n^n}$$
$$= 1 + 1 + \frac{n(n-1)}{2!}\frac{1}{n^2} + \frac{n(n-1)(n-2)}{3!}\frac{1}{n^3} + \dots + \frac{n(n-1)\cdots 1}{n!}\frac{1}{n^n}$$
$$= 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \frac{1}{3!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) + \dots + \frac{1}{n!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{n-1}{n}\right).$$

Запишем аналогичное разложение для $a_{n+1}$:
$$a_{n+1} = 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n+1}\right) + \dots + \frac{1}{n!}\left(1 - \frac{1}{n+1}\right)\cdots\left(1 - \frac{n-1}{n+1}\right) + \frac{1}{(n+1)!}\left(1 - \frac{1}{n+1}\right)\cdots\left(1 - \frac{n}{n+1}\right).$$

Сравним слагаемые: для любого $k \in \{1, \dots, n-1\}$ имеем
$$0 < 1 - \frac{k}{n} < 1 - \frac{k}{n+1}.$$
Значит, первые $n+1$ слагаемых в записи $a_n$ не превосходят соответствующих слагаемых в записи $a_{n+1}$ (а начиная с 3-го — строго меньше). Кроме того, у $a_{n+1}$ есть ещё одно дополнительное строго положительное $(n+2)$-е слагаемое. Следовательно, $a_n < a_{n+1}$ для всех $n \in \mathbb{N}$.

**2. Докажем, что последовательность ограничена сверху.**
В разложении $a_n$ каждый множитель вида $\left(1 - \frac{k}{n}\right)$ строго меньше $1$ (при $n \geqslant 2$, а при $n = 1$ имеем $a_1 = 2 < 3$). Поэтому для всех $n \in \mathbb{N}$:
$$a_n \leqslant 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \dots + \frac{1}{n!}.$$
Так как для всех $k \geqslant 2$ выполняется $k! = 1 \cdot 2 \cdot 3 \cdots k \geqslant 2^{k-1}$, то $\frac{1}{k!} \leqslant \frac{1}{2^{k-1}}$. Оценивая сумму геометрической прогрессией:
$$a_n \leqslant 1 + \left(1 + \frac{1}{2} + \frac{1}{2^2} + \dots + \frac{1}{2^{n-1}}\right) = 1 + \frac{1 - (1/2)^n}{1 - 1/2} = 3 - \frac{1}{2^{n-1}} < 3.$$

По теореме 4.1 (и замечанию 4.1) последовательность $(a_n)$ имеет конечный предел $e \in \mathbb{R}$, причём $2 \leqslant e \leqslant 3$. $\square$`,
    shortProof: String.raw`Раскладываем $a_n = (1 + 1/n)^n$ по биному Ньютона:
$$a_n = 1 + 1 + \sum_{k=2}^{n} \frac{1}{k!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{k-1}{n}\right).$$
1. **Возрастание:** при замене $n$ на $n+1$ каждый множитель $(1 - j/n)$ увеличивается, плюс появляется лишнее положительное слагаемое $\Rightarrow a_n < a_{n+1}$.
2. **Ограниченность сверху:** все скобки $< 1$ и $k! \geqslant 2^{k-1}$ ($k \geqslant 2$), поэтому $a_n < 1 + 1 + \frac{1}{2} + \dots + \frac{1}{2^{n-1}} < 3$.
По теореме 4.1 существует конечный предел $e = \lim_{n\to\infty}(1 + 1/n)^n$.`,
  },
  {
    id: 12,
    topicId: 'sequences',
    title: 'Критерий Коши для предела последовательности',
    kind: 'proof',
    textbookRef: 'Опр. 5.1, Теорема 5.1, п. 5, стр. 33–34',
    statement: String.raw`**Определение 5.1 (стр. 33).** Последовательность $(a_n)$ называется *фундаментальной*, если
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n, m \geqslant n_0(\varepsilon) \Rightarrow |a_n - a_m| \leqslant \varepsilon$$
(эквивалентно, см. замечание 5.1: $\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n \geqslant n_0(\varepsilon),\ \forall p \in \mathbb{N} \Rightarrow |a_n - a_{n+p}| \leqslant \varepsilon$).

**Теорема 5.1 (критерий Коши сходимости последовательности).** Для сходимости последовательности $(a_n)$ необходимо и достаточно, чтобы она была фундаментальной.`,
    fullProof: String.raw`**Необходимость.** Пусть $a_n \xrightarrow[n\to\infty]{} a$. Возьмём произвольное $\varepsilon > 0$. По определению предела (опр. 3.1) для $\varepsilon / 2 > 0$ найдётся номер $n_0(\varepsilon / 2) > 0$ такой, что для всех $n, m \geqslant n_0(\varepsilon / 2)$:
$$|a_n - a| \leqslant \frac{\varepsilon}{2}, \qquad |a_m - a| \leqslant \frac{\varepsilon}{2}.$$
По неравенству треугольника для всех $n, m \geqslant n_0(\varepsilon / 2)$:
$$|a_n - a_m| = |(a_n - a) - (a_m - a)| \leqslant |a_n - a| + |a_m - a| \leqslant \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
Значит, последовательность $(a_n)$ фундаментальна.

**Достаточность.** Пусть $(a_n)$ фундаментальна, т. е.
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n, m \geqslant n_0(\varepsilon) \Rightarrow |a_n - a_m| \leqslant \varepsilon.$$

*Шаг 1 (ограниченность).* Возьмём $\varepsilon = 1$ и зафиксируем какой-нибудь номер $m \geqslant n_0(1)$. Тогда для всех $n \geqslant n_0(1)$ имеем $|a_n - a_m| \leqslant 1$, т. е.
$$a_m - 1 \leqslant a_n \leqslant a_m + 1.$$
Значит, остаток последовательности ограничен, следовательно, ограничена вся последовательность $(a_n)$.

*Шаг 2 (выбор сходящейся подпоследовательности).* По принципу выбора (теорема 4.3) из ограниченной последовательности $(a_n)$ можно выделить сходящуюся подпоследовательность $(a_{n_k})$: пусть $a_{n_k} \xrightarrow[k\to\infty]{} a \in \mathbb{R}$.

*Шаг 3 (сходимость всей последовательности к $a$).* Возьмём произвольное $\varepsilon > 0$ и соответствующий порог $n_0(\varepsilon)$ из определения фундаментальности. Поскольку $n_k \to \infty$, для достаточно больших $k$ имеем $n_k \geqslant n_0(\varepsilon)$. Поэтому при любом фиксированном $n \geqslant n_0(\varepsilon)$ и всех достаточно больших $k$ выполнено:
$$|a_n - a_{n_k}| \leqslant \varepsilon \iff a_{n_k} - \varepsilon \leqslant a_n \leqslant a_{n_k} + \varepsilon.$$
Переходя в этом двойном неравенстве к пределу при $k \to \infty$ (по свойству 3.4 о предельном переходе в неравенствах), получаем:
$$a - \varepsilon \leqslant a_n \leqslant a + \varepsilon \iff |a_n - a| \leqslant \varepsilon \qquad \forall n \geqslant n_0(\varepsilon).$$
Это и означает, что $a_n \xrightarrow[n\to\infty]{} a$. $\square$`,
    shortProof: String.raw`**($\Rightarrow$)** Пусть $a_n \to a$. Для $\varepsilon > 0$ при $n, m \geqslant n_0(\varepsilon/2)$ имеем $|a_n - a_m| \leqslant |a_n - a| + |a_m - a| \leqslant \varepsilon/2 + \varepsilon/2 = \varepsilon$.

**($\Leftarrow$)** Пусть $(a_n)$ фундаментальна:
1. При $\varepsilon = 1$ и фиксированном $m \geqslant n_0(1)$ имеем $a_m - 1 \leqslant a_n \leqslant a_m + 1$ $\forall n \geqslant n_0(1)$ $\Rightarrow$ $(a_n)$ ограничена.
2. По принципу выбора (Т. 4.3) $\exists a_{n_k} \to a$.
3. При фиксированном $n \geqslant n_0(\varepsilon)$ и больших $k$ (таких, что $n_k \geqslant n_0(\varepsilon)$) имеем $a_{n_k} - \varepsilon \leqslant a_n \leqslant a_{n_k} + \varepsilon$. Переход к пределу при $k \to \infty$ (св. 3.4) даёт $|a_n - a| \leqslant \varepsilon$ $\forall n \geqslant n_0(\varepsilon)$, т. е. $a_n \to a$.`,
  },
  {
    id: 13,
    topicId: 'limits-continuity',
    title: 'Определение предела функции и М-лемма',
    kind: 'mixed',
    textbookRef: 'п. 7, Лемма 7.1, стр. 43–44',
    statement: String.raw`Пусть функция $f$ определена в $\Delta$-окрестности $U_\Delta(c) = \{x \in \mathbb{R} : |x - c| \leqslant \Delta\}$ ($\Delta > 0$) точки $c$, за исключением, быть может, самой точки $c$ (т. е. на *проколотой окрестности* $U_\Delta(c) \setminus \{c\}$).

**Определение предела функции (по Коши).** Говорят, что функция $f$ имеет предел $A \in \mathbb{R}$ при $x \to c$ (пишут $\lim_{x \to c} f(x) = A$ или $f(x) \xrightarrow[x\to c]{} A$), если
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ 0 < |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - A| \leqslant \varepsilon.$$

**Лемма 7.1 ($M$-лемма для предела функции).** Если
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ 0 < |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - A| \leqslant M\varepsilon,$$
где $M > 0$ — постоянная, не зависящая от $x$ и $\varepsilon$, то $f(x) \xrightarrow[x\to c]{} A$.`,
    explanation: String.raw`**Геометрический смысл (рис. 14, стр. 44):**
Какую бы горизонтальную полосу шириной $2\varepsilon$ вокруг прямой $y = A$ (т. е. $A - \varepsilon \leqslant y \leqslant A + \varepsilon$) мы ни взяли, всегда найдётся вертикальная полоса $[c - \delta, c + \delta]$ такая, что все точки графика $y = f(x)$, попавшие в эту вертикальную полосу (кроме, возможно, точки на самой прямой $x = c$), лежат внутри выбранной горизонтальной полосы.

**Важные замечания:**
- Функция может даже не быть определена в точке $c$; а если определена, то значение $f(c)$ не влияет на предел и не обязано равняться $A$.
- **Отрицание** утверждения $\lim_{x\to c} f(x) = A$:
$$\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x_0 \in U_\Delta(c) : 0 < |x_0 - c| \leqslant \delta,\ |f(x_0) - A| > \varepsilon_0.$$
- В учебнике условие $x \in U_\Delta(c)$ гарантирует, что $f(x)$ определена при рассматриваемых $x$ (можно также явно требовать $\delta(\varepsilon) \leqslant \Delta$).`,
    fullProof: String.raw`**Доказательство леммы 7.1 ($M$-лемма для предела функции).**
Возьмём произвольное $\varepsilon_1 > 0$. Положим $\varepsilon = \frac{\varepsilon_1}{M} > 0$ (так как $M > 0$ не зависит от $x$ и $\varepsilon$). По условию леммы существует $\delta\!\left(\frac{\varepsilon_1}{M}\right) > 0$ такое, что для всех $x \in U_\Delta(c)$ с $0 < |x - c| \leqslant \delta\!\left(\frac{\varepsilon_1}{M}\right)$ выполняется
$$|f(x) - A| \leqslant M\varepsilon = M \cdot \frac{\varepsilon_1}{M} = \varepsilon_1.$$
Выбирая в определении предела $\delta_1(\varepsilon_1) = \delta(\varepsilon_1 / M)$, получаем $\lim_{x\to c} f(x) = A$. $\square$`,
    shortProof: String.raw`Для произвольного $\varepsilon_1 > 0$ берём $\varepsilon = \varepsilon_1 / M > 0$. По условию при $x \in U_\Delta(c)$, $0 < |x - c| \leqslant \delta(\varepsilon_1 / M)$ имеем $|f(x) - A| \leqslant M\varepsilon = \varepsilon_1$. Значит $f(x) \to A$ при $x \to c$.`,
  },
  {
    id: 14,
    topicId: 'limits-continuity',
    title: 'Критерий Гейне для предела функции',
    kind: 'proof',
    textbookRef: 'Теорема 7.1, п. 7, стр. 45',
    statement: String.raw`Для того чтобы функция $f(x)$, определённая в проколотой окрестности $U_\Delta(c) \setminus \{c\}$ точки $c$, имела предел $A$ при $x \to c$, необходимо и достаточно, чтобы для **любой** последовательности $x_n \xrightarrow[n\to\infty]{} c$, $x_n \neq c$ (и $x_n \in U_\Delta(c)$), последовательность значений $f(x_n)$ сходилась к $A$.`,
    fullProof: String.raw`**Необходимость.** Пусть $\lim_{x\to c} f(x) = A$. Возьмём произвольную последовательность $x_n \to c$, $x_n \neq c$, и произвольное $\varepsilon > 0$.

По определению предела функции (п. 7):
$$\exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ 0 < |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - A| \leqslant \varepsilon.$$
Так как $x_n \to c$ и $x_n \neq c$, для положительного числа $\delta(\varepsilon)$ существует номер $n_0(\delta(\varepsilon)) > 0$ (достаточно большой, чтобы $x_n \in U_\Delta(c)$ при $n \geqslant n_0$, т. е. при необходимости заменим $\delta(\varepsilon)$ на $\min\{\delta(\varepsilon), \Delta\}$) такой, что:
$$\forall n \geqslant n_0(\delta(\varepsilon)) \Rightarrow 0 < |x_n - c| \leqslant \delta(\varepsilon).$$
Тогда для всех $n \geqslant n_0(\delta(\varepsilon))$ получаем $|f(x_n) - A| \leqslant \varepsilon$. Это означает, что $\lim_{n\to\infty} f(x_n) = A$.

**Достаточность.** Докажем от противного. Пусть условие выполнено, но $\lim_{x\to c} f(x) \neq A$. Запишем отрицание определения предела функции:
$$\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x_0 \in U_\Delta(c) : 0 < |x_0 - c| \leqslant \delta \quad \text{и} \quad |f(x_0) - A| > \varepsilon_0.$$
Для каждого $n \in \mathbb{N}$ положим $\delta_n = \frac{1}{n}$ и выберем соответствующую точку $x_{0,n} \in U_\Delta(c)$ такую, что:
$$0 < |x_{0,n} - c| \leqslant \frac{1}{n} \qquad \text{и} \qquad |f(x_{0,n}) - A| > \varepsilon_0.$$
Последовательность $(x_{0,n})$ удовлетворяет условиям $x_{0,n} \xrightarrow[n\to\infty]{} c$ (по лемме о сжатой последовательности) и $x_{0,n} \neq c$, однако последовательность $(f(x_{0,n}))$ **не** стремится к $A$ (так как $|f(x_{0,n}) - A| > \varepsilon_0$ при всех $n$). Получено противоречие с условием теоремы. $\square$`,
    shortProof: String.raw`**($\Rightarrow$)** Для $\varepsilon > 0$ по определению предела функции $\exists \delta(\varepsilon) \in (0, \Delta]$: $0 < |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - A| \leqslant \varepsilon$. Так как $x_n \to c$, $x_n \neq c$, $\exists n_0$: $\forall n \geqslant n_0$ имеем $0 < |x_n - c| \leqslant \delta(\varepsilon)$, откуда $|f(x_n) - A| \leqslant \varepsilon$, т. е. $f(x_n) \to A$.

**($\Leftarrow$)** От противного: если $f(x) \not\to A$, то $\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x_0 \in U_\Delta(c)$ с $0 < |x_0 - c| \leqslant \delta$ и $|f(x_0) - A| > \varepsilon_0$. Взяв $\delta_n = 1/n$, получим последовательность $x_{0,n} \to c$, $x_{0,n} \neq c$, для которой $f(x_{0,n}) \not\to A$ — противоречие.`,
    errata: [
      {
        id: 'q14-e1',
        location: 'Стр. 45, доказательство теоремы 7.1 (достаточность)',
        severity: 'typo',
        text: 'В предпоследнем предложении написано: «Отсюда следует, что $x_{0,n} \\to c$, $x_n \\ne c$, но $f(x_{0,n})$ не стремится к $A$».',
        correction: 'Должно быть $x_{0,n} \\ne c$ (опечатка в индексе: вместо $x_n$ нужно $x_{0,n}$). Кроме того, в «необходимости» стоит явно уточнять, что $\\delta(\\varepsilon) \\leqslant \\Delta$ (чтобы гарантировать $x_n \\in U_\\Delta(c)$).',
      },
    ],
  },
  {
    id: 15,
    topicId: 'limits-continuity',
    title: 'Критерий Коши для предела функции',
    kind: 'proof',
    textbookRef: 'Теорема 8.1, п. 8, стр. 47–48',
    statement: String.raw`Функция $f : U_\Delta(c) \setminus \{c\} \to \mathbb{R}$ имеет конечный предел при $x \to c$ тогда и только тогда, когда
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x', x'' \in U_\Delta(c),\ 0 < |x' - c| \leqslant \delta(\varepsilon),\ 0 < |x'' - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x') - f(x'')| \leqslant \varepsilon.$$`,
    fullProof: String.raw`**Необходимость.** Пусть существует конечный предел $\lim_{x\to c} f(x) = A \in \mathbb{R}$. Возьмём произвольное $\varepsilon > 0$. По определению предела для $\varepsilon / 2 > 0$ существует $\delta(\varepsilon / 2) > 0$ такое, что для любых $x', x'' \in U_\Delta(c)$, удовлетворяющих $0 < |x' - c| \leqslant \delta(\varepsilon / 2)$ и $0 < |x'' - c| \leqslant \delta(\varepsilon / 2)$, выполняются неравенства:
$$|f(x') - A| \leqslant \frac{\varepsilon}{2}, \qquad |f(x'') - A| \leqslant \frac{\varepsilon}{2}.$$
По неравенству треугольника:
$$|f(x') - f(x'')| = |(f(x') - A) - (f(x'') - A)| \leqslant |f(x') - A| + |f(x'') - A| \leqslant \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$

**Достаточность.** Пусть условие Коши выполнено. Выберем произвольную последовательность $x_n \in U_\Delta(c) \setminus \{c\}$ с $x_n \xrightarrow[n\to\infty]{} c$.

Покажем, что последовательность $(f(x_n))$ фундаментальна. Возьмём произвольное $\varepsilon > 0$ и найдём соответствующее $\delta(\varepsilon) > 0$ из условия теоремы. Так как $x_n \to c$, найдётся номер $n_0(\delta(\varepsilon))$ такой, что для всех $n, m \geqslant n_0(\delta(\varepsilon))$ выполняются $0 < |x_n - c| \leqslant \delta(\varepsilon)$ и $0 < |x_m - c| \leqslant \delta(\varepsilon)$ (так как $x_n, x_m \in U_\Delta(c) \setminus \{c\}$). По условию теоремы:
$$|f(x_n) - f(x_m)| \leqslant \varepsilon \qquad \forall n, m \geqslant n_0(\delta(\varepsilon)).$$
Значит, $(f(x_n))$ фундаментальна, и по критерию Коши для последовательностей (теорема 5.1) существует конечный предел $A = \lim_{n\to\infty} f(x_n) \in \mathbb{R}$.

Теперь докажем, что $\lim_{x\to c} f(x) = A$. Снова для произвольного $\varepsilon > 0$ возьмём $\delta(\varepsilon) > 0$ из условия теоремы и зафиксируем любое $x \in U_\Delta(c)$ с $0 < |x - c| \leqslant \delta(\varepsilon)$. Для всех $n \geqslant n_0(\delta(\varepsilon))$ имеем $0 < |x_n - c| \leqslant \delta(\varepsilon)$, поэтому по условию Коши:
$$|f(x) - f(x_n)| \leqslant \varepsilon \iff f(x_n) - \varepsilon \leqslant f(x) \leqslant f(x_n) + \varepsilon.$$
Переходя к пределу при $n \to \infty$ (с учётом $f(x_n) \to A$), получаем:
$$A - \varepsilon \leqslant f(x) \leqslant A + \varepsilon \iff |f(x) - A| \leqslant \varepsilon.$$
Это верно для всех $x \in U_\Delta(c)$ с $0 < |x - c| \leqslant \delta(\varepsilon)$, следовательно, $\lim_{x\to c} f(x) = A$. $\square$`,
    shortProof: String.raw`**($\Rightarrow$)** Если $f(x) \to A$, то для $\varepsilon > 0$ берём $\delta(\varepsilon/2)$: при $0 < |x' - c|, |x'' - c| \leqslant \delta(\varepsilon/2)$ имеем $|f(x') - f(x'')| \leqslant |f(x') - A| + |f(x'') - A| \leqslant \varepsilon$.

**($\Leftarrow$)** Берём произвольную $x_n \in U_\Delta(c) \setminus \{c\}$, $x_n \to c$. Для $\varepsilon > 0$ при $n, m \geqslant n_0(\delta(\varepsilon))$ имеем $0 < |x_n - c|, |x_m - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x_n) - f(x_m)| \leqslant \varepsilon$. Значит $(f(x_n))$ фундаментальна, и по теореме 5.1 $f(x_n) \to A \in \mathbb{R}$. Для любого $x \in U_\Delta(c)$ с $0 < |x - c| \leqslant \delta(\varepsilon)$ и $n \geqslant n_0(\delta(\varepsilon))$ имеем $f(x_n) - \varepsilon \leqslant f(x) \leqslant f(x_n) + \varepsilon$. Переход к пределу при $n \to \infty$ даёт $|f(x) - A| \leqslant \varepsilon$, т. е. $f(x) \to A$.`,
    errata: [
      {
        id: 'q15-e1',
        location: 'Стр. 47, формулировка теоремы 8.1',
        severity: 'typo',
        text: 'Написано: «Функция $f : U_\\Delta(c) \\to \\mathbb{R}$».',
        correction: 'Для существования предела в точке $c$ функция может быть не определена в самой точке $c$, поэтому точнее писать $f : U_\\Delta(c) \\setminus \\{c\\} \\to \\mathbb{R}$.',
      },
      {
        id: 'q15-e2',
        location: 'Стр. 48, достаточность теоремы 8.1',
        severity: 'omission',
        text: 'Написано: «$|x_n - c| \\leqslant \\delta(\\varepsilon), |x_m - c| \\leqslant \\delta(\\varepsilon)$» без требования $0 < |x_n - c|$ и $x_n \\in U_\\Delta(c)$.',
        correction: 'Следует явно оговорить, что $x_n \\in U_\\Delta(c) \\setminus \\{c\\}$ (это возможно при всех достаточно больших $n$, поскольку $x_n \\to c$ и $x_n \\neq c$), чтобы подстановка в условие Коши была строго обоснована.',
      },
    ],
  },
  {
    id: 16,
    topicId: 'limits-continuity',
    title: 'Определение непрерывности функции и типы точек разрыва',
    kind: 'explanation',
    textbookRef: 'п. 12, п. 13, стр. 58–65',
    statement: String.raw`Пусть функция $f(x)$ определена на отрезке $U_\Delta(c) = [c - \Delta, c + \Delta]$, $\Delta > 0$. Функция $f(x)$ называется **непрерывной в точке $c$**, если
$$\lim_{x \to c} f(x) = f(c),$$
или на формальном языке:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - f(c)| \leqslant \varepsilon.$$`,
    explanation: String.raw`**Эквивалентная запись через приращения (стр. 59):**
Обозначим $\Delta x = x - c$ (приращение аргумента) и $\Delta y = f(c + \Delta x) - f(c)$ (приращение функции). Непрерывность в точке $c$ равносильна условию:
$$\lim_{\Delta x \to 0} \Delta y = 0.$$

**Односторонняя непрерывность (стр. 60):**
- $f$ *непрерывна справа* в точке $c$ (если определена на $[c, c+\Delta]$), когда $\lim_{x \to c+0} f(x) = f(c)$.
- $f$ *непрерывна слева* в точке $c$ (если определена на $[c-\Delta, c]$), когда $\lim_{x \to c-0} f(x) = f(c)$.
- Функция непрерывна в точке $c$ $\iff$ она непрерывна и слева, и справа в $c$.
- Множество непрерывных на промежутке $|a, b|$ функций обозначается $C^0(|a, b|)$.

**Классификация точек разрыва (п. 13, стр. 62–65):**
Если равенство $\lim_{x\to c} f(x) = f(c)$ не выполняется, точка $c$ называется *точкой разрыва*. Различают 4 случая:
1. **Точка устранимого разрыва:** предел $\lim_{x\to c} f(x)$ существует и конечен, но $\lim_{x\to c} f(x) \neq f(c)$. Пример: $f(x) = \frac{\sin x}{x}$ при $x \neq 0$, $f(0) = 0$ (предел равен $1 \neq 0$).
2. **Точка конечного скачка:** существуют конечные односторонние пределы $f(c - 0)$ и $f(c + 0)$, но $f(c - 0) \neq f(c + 0)$. Пример: $y = \operatorname{sgn} x$ в точке $x = 0$ ($f(-0) = -1 \neq 1 = f(+0)$).
3. **Точка бесконечного скачка:** существуют односторонние пределы $f(c - 0)$ и $f(c + 0)$ (конечные или бесконечные), и хотя бы один из них бесконечен. Пример: $f(x) = 1/x$ при $x > 0$, $f(x) = 0$ при $x \leqslant 0$ ($f(+0) = +\infty$).
4. **Точка неопределённости:** хотя бы один из односторонних пределов $f(c - 0), f(c + 0)$ не существует. Примеры: $f(x) = \sin(1/x)$ ($x \neq 0$), $f(0) = 0$ в точке $0$; функция Дирихле $D(x)$ в каждой точке $\mathbb{R}$.

**Группировка по родам (стр. 63):**
- **Разрывы первого рода:** точки устранимого разрыва и точки конечного скачка (случаи 1 и 2).
- **Разрывы второго рода:** точки бесконечного скачка и точки неопределённости (случаи 3 и 4).`,
    errata: [
      {
        id: 'q16-e1',
        location: 'Стр. 61, определение непрерывности на промежутке |a, b|',
        severity: 'error',
        text: 'Напечатано: «непрерывна **справа** в точке $b$, если точка $b$ принадлежит промежутку $|a, b|$, и непрерывна **слева** в точке $a$, если $a \\in |a, b|$».',
        correction: 'Стороны перепутаны местами! Правильно: функция непрерывна **слева** в правом конце $b$ ($\\lim_{x \\to b-0} f(x) = f(b)$), если $b \\in |a, b|$, и непрерывна **справа** в левом конце $a$ ($\\lim_{x \\to a+0} f(x) = f(a)$), если $a \\in |a, b|$.',
      },
      {
        id: 'q16-e2',
        location: 'Стр. 62, п. 13 (классификация точек разрыва)',
        severity: 'omission',
        text: 'Условие требует, чтобы $f$ была определена в полной окрестности $U_\\Delta(c)$ (включая саму точку $c$).',
        correction: 'В стандартном анализе к точкам разрыва (в частности, устранимого) относят также точки, где $f$ определена только в проколотой окрестности $U_\\Delta(c) \\setminus \\{c\\}$, а в самой точке $c$ не определена.',
      },
    ],
  },
  {
    id: 17,
    topicId: 'limits-continuity',
    title: 'Критерий Гейне непрерывности',
    kind: 'proof',
    textbookRef: 'Теорема 12.1, Замечание 12.1, п. 12, стр. 59–61',
    statement: String.raw`Функция $f(x)$, определённая в окрестности $U_\Delta(c)$ точки $c$, непрерывна в точке $c$ тогда и только тогда, когда для **любой** последовательности $x_n \xrightarrow[n\to\infty]{} c$ ($x_n \in U_\Delta(c)$) имеет место сходимость
$$f(x_n) \xrightarrow[n\to\infty]{} f(c).$$`,
    fullProof: String.raw`Обратите внимание: в отличие от критерия Гейне для предела функции (теорема 7.1), здесь **допускается** равенство $x_n = c$ для некоторых (или всех) $n$.

**Необходимость.** Пусть функция $f$ непрерывна в точке $c$, т. е.
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ |x - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x) - f(c)| \leqslant \varepsilon.$$
Возьмём произвольную последовательность $x_n \in U_\Delta(c)$ с $x_n \to c$ и произвольное $\varepsilon > 0$. Выберем $\delta(\varepsilon) > 0$ из определения непрерывности. Так как $x_n \to c$, найдётся номер $n_0(\delta(\varepsilon)) > 0$ такой, что для всех $n \geqslant n_0(\delta(\varepsilon))$ имеем $|x_n - c| \leqslant \delta(\varepsilon)$ (в том числе если $x_n = c$, тогда $|x_n - c| = 0 \leqslant \delta(\varepsilon)$). Отсюда:
$$\forall n \geqslant n_0(\delta(\varepsilon)) \Rightarrow |f(x_n) - f(c)| \leqslant \varepsilon,$$
т. е. $f(x_n) \xrightarrow[n\to\infty]{} f(c)$.

**Достаточность.** Докажем от противного. Пусть условие теоремы выполнено, но функция $f$ не является непрерывной в точке $c$. Запишем отрицание определения непрерывности:
$$\exists \varepsilon_0 > 0\ \forall \delta > 0\ \exists x_0 \in U_\Delta(c) : |x_0 - c| \leqslant \delta \quad \text{и} \quad |f(x_0) - f(c)| > \varepsilon_0.$$
(Ясно, что автоматически $x_0 \neq c$, так как при $x_0 = c$ было бы $|f(c) - f(c)| = 0 \leqslant \varepsilon_0$.)

Для каждого $n \in \mathbb{N}$ положим $\delta_n = \frac{1}{n}$ и выберем соответствующую точку $x_{0,n} \in U_\Delta(c)$ такую, что:
$$|x_{0,n} - c| \leqslant \frac{1}{n} \qquad \text{и} \qquad |f(x_{0,n}) - f(c)| > \varepsilon_0.$$
Последовательность $(x_{0,n})$ сходится к $c$ (по лемме о сжатой последовательности), однако $(f(x_{0,n}))$ **не** сходится к $f(c)$, что противоречит условию теоремы. $\square$

*(Также аналогично формулируется критерий Гейне односторонней непрерывности: см. замечание 12.1, стр. 60–61.)*`,
    shortProof: String.raw`Можно сослаться на критерий Гейне предела функции (Т. 7.1) с $A = f(c)$, отметив, что при $x_n = c$ равенство $f(x_n) = f(c)$ выполнено автоматически.
Прямое доказательство:
- **($\Rightarrow$)** Для $\varepsilon > 0$ берём $\delta(\varepsilon)$ из непрерывности; при $n \geqslant n_0(\delta(\varepsilon))$ имеем $|x_n - c| \leqslant \delta(\varepsilon) \Rightarrow |f(x_n) - f(c)| \leqslant \varepsilon$.
- **($\Leftarrow$)** От противного: если $f$ разрывна в $c$, то $\exists \varepsilon_0 > 0\ \forall \delta_n = 1/n\ \exists x_{0,n} \in U_\Delta(c)$ с $|x_{0,n} - c| \leqslant 1/n$ и $|f(x_{0,n}) - f(c)| > \varepsilon_0$. Тогда $x_{0,n} \to c$, но $f(x_{0,n}) \not\to f(c)$ — противоречие.`,
  },
  {
    id: 18,
    topicId: 'limits-continuity',
    title: 'Критерий непрерывности монотонной функции',
    kind: 'proof',
    textbookRef: 'Лемма 14.1, Теорема 14.1, п. 14, стр. 65–67',
    statement: String.raw`**Лемма 14.1.** Если функция $f : |a, b| \to \mathbb{R}$ монотонна, то для любого $x_0 \in (a, b)$ существуют конечные односторонние пределы $f(x_0 - 0)$ и $f(x_0 + 0)$, причём для возрастающей функции
$$f(x_0 - 0) \leqslant f(x_0) \leqslant f(x_0 + 0)$$
(для убывающей — неравенства меняются на противоположные).

**Теорема 14.1 (критерий непрерывности монотонной функции).** Для непрерывности возрастающей на отрезке $[a, b]$ функции $f$ необходимо и достаточно, чтобы множеством её значений был отрезок $[f(a), f(b)]$. Для убывающей на $[a, b]$ функции — отрезок $[f(b), f(a)]$.`,
    fullProof: String.raw`**Доказательство леммы 14.1 (для возрастающей функции).**
Зафиксируем $x_0 \in (a, b)$. Для любого $x \in (a, x_0)$ имеем $f(x) \leqslant f(x_0)$, поэтому непустое множество $L = \{f(x) : x \in (a, x_0)\}$ ограничено сверху. По теореме о гранях существует $A = \sup L \in \mathbb{R}$, причём $A \leqslant f(x_0)$ (так как $f(x_0)$ — одна из верхних граней $L$).

По определению супремума для любого $\varepsilon > 0$ найдётся точка $x_\varepsilon \in (a, x_0)$ такая, что $f(x_\varepsilon) > A - \varepsilon$. В силу возрастания $f$ для всех $x \in [x_\varepsilon, x_0)$ имеем $A - \varepsilon < f(x_\varepsilon) \leqslant f(x) \leqslant A$. Полагая $\delta(\varepsilon) = x_0 - x_\varepsilon > 0$, получаем:
$$\forall x \in (a, b),\ 0 < x_0 - x \leqslant \delta(\varepsilon) \Rightarrow A - \varepsilon < f(x) \leqslant A,$$
значит, $f(x_0 - 0) = A \leqslant f(x_0)$. Аналогично доказывается существование $f(x_0 + 0) = B = \inf\{f(x) : x \in (x_0, b)\} \geqslant f(x_0)$. $\square$

**Доказательство теоремы 14.1 (для возрастающей функции).**
Если $f$ постоянна ($f(a) = f(b)$), утверждение очевидно. Пусть $A = f(a) < f(b) = B$. Так как $f$ возрастает, $E_f \subseteq [A, B]$.

**Необходимость.** Пусть $f$ непрерывна на $[a, b]$. Возьмём произвольное $y_0 \in (A, B)$ (значения $A, B$ достигаются в точках $a, b$). Рассмотрим множество
$$S = \{x \in [a, b] : f(x) < y_0\}.$$
Оно непусто ($a \in S$) и ограничено сверху (числом $b$), значит по теореме о гранях существует $x_0 = \sup S \in [a, b]$.

Отметим, что $x_0 \in (a, b)$: если бы $x_0 = a$, то по непрерывности справа $f(a) = A < y_0$ нашлись бы $x > a$ с $f(x) < y_0$ ($x \in S$, противоречие с $x_0 = \sup S$); аналогично $x_0 \neq b$, так как $f(b) = B > y_0$ и по непрерывности слева $f(x) > y_0$ вблизи $b$.

1) Докажем, что $f(x_0 - 0) \leqslant y_0$: для любого $x \in [a, x_0)$ имеем $f(x) < y_0$ (если бы нашлась точка $x_1 \in [a, x_0)$ с $f(x_1) \geqslant y_0$, то по возрастанию $f(x) \geqslant y_0$ при всех $x \in [x_1, b]$, откуда $x_0 = \sup S \leqslant x_1$ — противоречие). Переходя к пределу при $x \to x_0 - 0$, получим $f(x_0 - 0) \leqslant y_0$.
2) Докажем, что $f(x_0 + 0) \geqslant y_0$: для любого $x \in (x_0, b]$ имеем $f(x) \geqslant y_0$ (иначе $x \in S$ и $x_0 = \sup S \geqslant x$ — противоречие). Переходя к пределу при $x \to x_0 + 0$, получим $f(x_0 + 0) \geqslant y_0$.

Так как $f$ непрерывна в $x_0$, имеем $f(x_0 - 0) = f(x_0) = f(x_0 + 0)$, следовательно, $f(x_0) = y_0$. Значит, $E_f = [A, B]$.

**Достаточность.** Пусть $E_f = [f(a), f(b)]$. Допустим противное: $f$ разрывна в некоторой точке $x_0 \in [a, b]$.

Пусть сначала $x_0 \in (a, b)$. По лемме 14.1 $f(x_0 - 0) \leqslant f(x_0) \leqslant f(x_0 + 0)$, и разрывность означает, что хотя бы одно из неравенств строгое: либо $f(x_0 - 0) < f(x_0)$, либо $f(x_0) < f(x_0 + 0)$.
Пусть, например, $f(x_0 - 0) < f(x_0)$. Возьмём любое $\gamma \in (f(x_0 - 0), f(x_0))$ (очевидно, $\gamma \in [f(a), f(b)]$). Тогда:
- для всех $x \in [a, x_0)$ имеем $f(x) \leqslant f(x_0 - 0) < \gamma$;
- для всех $x \in [x_0, b]$ имеем $f(x) \geqslant f(x_0) > \gamma$.

Таким образом, значение $\gamma \in [f(a), f(b)]$ не достигается ни в одной точке отрезка $[a, b]$ — противоречие с условием $E_f = [f(a), f(b)]$. Случай $f(x_0) < f(x_0 + 0)$ и случаи концов $x_0 = a$ ($f(a) < f(a+0)$), $x_0 = b$ ($f(b-0) < f(b)$) рассматриваются точно так же. Значит, $f$ непрерывна на $[a, b]$. $\square$`,
    shortProof: String.raw`По лемме 14.1 для возрастающей $f$ $\forall x_0 \in (a, b)$ существуют конечные пределы $f(x_0 - 0) = \sup_{(a,x_0)} f \leqslant f(x_0) \leqslant \inf_{(x_0,b)} f = f(x_0 + 0)$.

**($\Rightarrow$)** Пусть $f$ непрерывна и $y_0 \in (f(a), f(b))$. Положим $S = \{x \in [a, b] : f(x) < y_0\}$, $x_0 = \sup S$. По возрастанию на $[a, x_0)$ имеем $f(x) < y_0 \Rightarrow f(x_0-0) \leqslant y_0$, а на $(x_0, b]$ имеем $f(x) \geqslant y_0 \Rightarrow f(x_0+0) \geqslant y_0$. По непрерывности $f(x_0) = y_0$.

**($\Leftarrow$)** Если $E_f = [f(a), f(b)]$, но $f$ разрывна в $x_0$, то, например, $f(x_0 - 0) < f(x_0)$. Любое $\gamma \in (f(x_0 - 0), f(x_0))$ не принимается ни слева от $x_0$ (там $f \leqslant f(x_0-0)$), ни в $x_0$ и правее (там $f \geqslant f(x_0)$) — противоречие.`,
    errata: [
      {
        id: 'q18-e1',
        location: 'Стр. 67, доказательство необходимости теоремы 14.1',
        severity: 'omission',
        text: 'В учебнике сразу рассматриваются оба односторонних предела $f(x_0 - 0)$ и $f(x_0 + 0)$ без явной проверки, что $x_0 = \\sup S$ — внутренняя точка интервала $(a, b)$.',
        correction: 'Нужно отметить, что $x_0 \\neq a$ (т. к. $f(a) < y_0$ и по непрерывности справа $f(x) < y_0$ на $[a, a+\\delta]$) и $x_0 \\neq b$ (т. к. $f(b) > y_0$ и по непрерывности слева $f(x) > y_0$ на $[b-\\delta, b]$).',
      },
    ],
  },
  {
    id: 19,
    topicId: 'limits-continuity',
    title: 'Непрерывность обратной функции',
    kind: 'proof',
    textbookRef: 'Теорема 14.2, п. 14, стр. 67–68',
    statement: String.raw`Пусть $f : [a, b] \to \mathbb{R}$ — непрерывная строго возрастающая функция. Тогда существует обратная функция $f^{-1}$, которая определена на отрезке $[f(a), f(b)]$, является непрерывной и строго возрастающей.

*(Аналогично, если $f$ строго убывает, $f^{-1}$ определена на $[f(b), f(a)]$, непрерывна и строго убывает.)*`,
    fullProof: String.raw`1. **Существование и область определения $f^{-1}$.**
Поскольку функция $f$ непрерывна и возрастает на $[a, b]$, по критерию непрерывности монотонной функции (теорема 14.1) множеством её значений $E_f$ является весь отрезок $[f(a), f(b)]$, т. е. отображение $f : [a, b] \to [f(a), f(b)]$ сюръективно.

В силу строгого возрастания $f$ разным точкам $x_1 \neq x_2$ соответствуют разные значения $f(x_1) \neq f(x_2)$, т. е. $f$ инъективно.

Следовательно, $f : [a, b] \to [f(a), f(b)]$ биективно, поэтому существует обратная функция $f^{-1} : [f(a), f(b)] \to [a, b]$.

2. **Строгое возрастание $f^{-1}$.**
Возьмём любые $y_1, y_2 \in [f(a), f(b)]$ с $y_1 < y_2$, и пусть $x_1 = f^{-1}(y_1)$, $x_2 = f^{-1}(y_2)$ (так что $f(x_1) = y_1$, $f(x_2) = y_2$). Если бы было $x_1 \geqslant x_2$, то в силу строгого возрастания $f$ получили бы $y_1 = f(x_1) \geqslant f(x_2) = y_2$ — противоречие. Значит, $x_1 < x_2$, т. е. $f^{-1}(y_1) < f^{-1}(y_2)$. Итак, $f^{-1}$ строго возрастает.

3. **Непрерывность $f^{-1}$.**
Множеством значений обратной функции $f^{-1}$ является весь отрезок $[a, b] = [f^{-1}(f(a)), f^{-1}(f(b))]$. Так как $f^{-1}$ монотонна (строго возрастает) на отрезке $[f(a), f(b)]$ и её множество значений — отрезок $[f^{-1}(f(a)), f^{-1}(f(b))]$, по критерию непрерывности монотонной функции (теорема 14.1) функция $f^{-1}$ непрерывна на отрезке $[f(a), f(b)]$. $\square$`,
    shortProof: String.raw`1. По теореме 14.1 (критерий непрерывности монотонной функции) $E_f = [f(a), f(b)]$ (сюръективность); по строгому возрастанию $f$ инъективна. Значит $f : [a, b] \to [f(a), f(b)]$ биективна и $\exists f^{-1} : [f(a), f(b)] \to [a, b]$.
2. Если $y_1 < y_2$, то $x_1 = f^{-1}(y_1) < f^{-1}(y_2) = x_2$ (иначе из $x_1 \geqslant x_2$ следовало бы $y_1 \geqslant y_2$), т. е. $f^{-1}$ строго возрастает.
3. Множество значений монотонной функции $f^{-1}$ — отрезок $[a, b] = [f^{-1}(f(a)), f^{-1}(f(b))]$, значит по теореме 14.1 $f^{-1}$ непрерывна.`,
  },
  {
    id: 20,
    topicId: 'limits-continuity',
    title: 'Непрерывность сложной функции',
    kind: 'proof',
    textbookRef: 'Теорема 14.3, п. 14, стр. 68',
    statement: String.raw`Если функция $f$ непрерывна в точке $x_0$, а функция $g$ непрерывна в точке $y_0 = f(x_0)$, то сложная функция $y = g(f(x))$ непрерывна в точке $x_0$.`,
    fullProof: String.raw`Воспользуемся критерием Гейне непрерывности функции (теорема 12.1).

Пусть $(x_n)$ — произвольная последовательность точек из области определения сложной функции $g \circ f$ такая, что $x_n \xrightarrow[n\to\infty]{} x_0$.

1. Так как функция $f$ непрерывна в точке $x_0$, по критерию Гейне непрерывности (теорема 12.1) последовательность $y_n = f(x_n)$ сходится к $y_0 = f(x_0)$:
$$y_n = f(x_n) \xrightarrow[n\to\infty]{} f(x_0) = y_0.$$

2. Так как функция $g$ непрерывна в точке $y_0$ и $y_n \to y_0$, снова применяя критерий Гейне непрерывности (теорема 12.1) к функции $g$, получаем:
$$g(y_n) \xrightarrow[n\to\infty]{} g(y_0), \qquad \text{т. е.} \qquad g(f(x_n)) \xrightarrow[n\to\infty]{} g(f(x_0)).$$

Поскольку это выполнено для любой последовательности $x_n \to x_0$, по критерию Гейне (в обратную сторону) сложная функция $g(f(x))$ непрерывна в точке $x_0$. $\square$`,
    shortProof: String.raw`Берём любую $x_n \to x_0$. По критерию Гейне непрерывности (Т. 12.1):
- из непрерывности $f$ в $x_0$: $y_n = f(x_n) \to f(x_0) = y_0$;
- из непрерывности $g$ в $y_0$: $g(y_n) \to g(y_0)$, т. е. $g(f(x_n)) \to g(f(x_0))$.
По критерию Гейне функция $g \circ f$ непрерывна в $x_0$.`,
    extraNote: String.raw`Сравните с **леммой 9.1** (предел сложной функции, стр. 52): там требовалось условие $\varphi(t) \neq b$ в проколотой окрестности, потому что $f(b)$ могло не существовать или отличаться от предела. Здесь же $g$ *непрерывна* в $y_0$, поэтому $y_n = y_0$ допустимо!`,
  },
  {
    id: 21,
    topicId: 'limits-continuity',
    title: 'Теорема о стабилизации знака',
    kind: 'proof',
    textbookRef: 'Теорема 12.2, п. 12, стр. 61',
    statement: String.raw`Пусть функция $f$ определена на промежутке $|a, b|$ и непрерывна в точке $c \in |a, b|$. Если $f(c) \neq 0$, то существует окрестность точки $c$, в которой $f(x)$ принимает значения того же знака, что и $f(c)$.

*(Если $c$ — конец отрезка $[a, b]$, под окрестностью понимается односторонняя окрестность $[a, a+\Delta]$ или $[b-\Delta, b]$.)*`,
    fullProof: String.raw`Докажем теорему для случая, когда $c$ — внутренняя точка промежутка $|a, b|$ и $f(c) > 0$.

Так как $f(c) > 0$, число $\varepsilon = \frac{f(c)}{2}$ строго положительно. Из непрерывности функции $f$ в точке $c$ следует существование такого $\delta(\varepsilon) > 0$ (считаем, что $[c - \delta(\varepsilon), c + \delta(\varepsilon)] \subset |a, b|$), что:
$$\forall x \in [c - \delta(\varepsilon), c + \delta(\varepsilon)] \Rightarrow |f(x) - f(c)| \leqslant \frac{f(c)}{2}.$$
Раскроем модуль:
$$f(c) - \frac{f(c)}{2} \leqslant f(x) \leqslant f(c) + \frac{f(c)}{2},$$
откуда для всех $x \in [c - \delta(\varepsilon), c + \delta(\varepsilon)]$:
$$f(x) \geqslant \frac{f(c)}{2} > 0.$$
Значит, в указанной окрестности функция $f(x)$ положительна (сохраняет знак $f(c)$).

Случай $f(c) < 0$ доказывается аналогично при $\varepsilon = \frac{|f(c)|}{2} = -\frac{f(c)}{2}$ (получим $f(x) \leqslant \frac{f(c)}{2} < 0$), а случаи концов $c = a, c = b$ — с использованием односторонней окрестности. $\square$`,
    shortProof: String.raw`Пусть $f(c) > 0$ (для $f(c) < 0$ аналогично с $\varepsilon = |f(c)|/2$). Положим $\varepsilon = \frac{f(c)}{2} > 0$. По непрерывности $f$ в $c$ $\exists \delta > 0$: при $x \in [c - \delta, c + \delta] \cap |a, b|$ имеем $|f(x) - f(c)| \leqslant \frac{f(c)}{2}$, откуда $f(x) \geqslant \frac{f(c)}{2} > 0$.`,
  },
  {
    id: 22,
    topicId: 'limits-continuity',
    title: 'Теорема о локальной ограниченности непрерывной функции',
    kind: 'proof',
    textbookRef: 'Теорема 12.3, п. 12, стр. 61–62',
    statement: String.raw`Пусть функция $f(x)$ определена на промежутке $|a, b|$ и непрерывна в точке $c \in |a, b|$. Тогда существует окрестность точки $c$, в которой функция $f$ ограничена.`,
    fullProof: String.raw`Докажем для случая, когда $c$ — внутренняя точка промежутка $|a, b|$ (на концах $a, b$ берётся соответствующая односторонняя окрестность).

Положим в определении непрерывности функции $f$ в точке $c$ значение $\varepsilon = 1 > 0$. Тогда существует $\delta(1) > 0$ (такое, что $[c - \delta(1), c + \delta(1)] \subset |a, b|$), для которого выполняется:
$$\forall x \in [c - \delta(1), c + \delta(1)] \Rightarrow |f(x) - f(c)| \leqslant 1.$$
Раскрывая модуль, получаем:
$$f(c) - 1 \leqslant f(x) \leqslant f(c) + 1 \qquad \forall x \in [c - \delta(1), c + \delta(1)],$$
т. е. $f(x) \in [f(c) - 1, f(c) + 1]$ (и $|f(x)| \leqslant |f(c)| + 1$). Следовательно, функция $f$ ограничена в окрестности $[c - \delta(1), c + \delta(1)]$. $\square$`,
    shortProof: String.raw`В определении непрерывности в точке $c$ берём $\varepsilon = 1$. Найдётся $\delta > 0$ такое, что при $x \in [c - \delta, c + \delta] \cap |a, b|$ выполняется $|f(x) - f(c)| \leqslant 1$, т. е. $f(c) - 1 \leqslant f(x) \leqslant f(c) + 1$. Значит $f$ ограничена в этой окрестности.`,
  },
  {
    id: 23,
    topicId: 'limits-continuity',
    title: 'Непрерывность суммы, произведения, частного функций',
    kind: 'proof',
    textbookRef: 'Теорема 12.4, п. 12, стр. 62',
    statement: String.raw`Если функции $f(x)$ и $g(x)$ непрерывны в точке $c$, то функции $f(x) + g(x)$ и $f(x)g(x)$ непрерывны в точке $c$. Если дополнительно $g(c) \neq 0$, то функция $\dfrac{f(x)}{g(x)}$ также непрерывна в точке $c$.`,
    fullProof: String.raw`По условию функции $f$ и $g$ непрерывны в точке $c$, т. е.
$$\lim_{x\to c} f(x) = f(c), \qquad \lim_{x\to c} g(x) = g(c).$$

1. **Сумма.** По свойству 8.2 (п. 1) о пределе суммы функций:
$$\lim_{x\to c}(f(x) + g(x)) = \lim_{x\to c} f(x) + \lim_{x\to c} g(x) = f(c) + g(c),$$
следовательно, функция $f(x) + g(x)$ непрерывна в точке $c$.

2. **Произведение.** По свойству 8.2 (п. 2) о пределе произведения функций:
$$\lim_{x\to c}(f(x)g(x)) = \lim_{x\to c} f(x) \cdot \lim_{x\to c} g(x) = f(c)g(c),$$
следовательно, функция $f(x)g(x)$ непрерывна в точке $c$.

3. **Частное.** Пусть дополнительно $g(c) \neq 0$. По теореме о стабилизации знака (теорема 12.2) существует окрестность $U_\Delta(c)$ точки $c$, в которой $g(x)$ сохраняет знак $g(c)$ и, следовательно, $g(x) \neq 0$ для всех $x \in U_\Delta(c)$. Значит, частное $\frac{f(x)}{g(x)}$ определено в этой окрестности. Применяя свойство 8.2 (п. 3) о пределе частного, получаем:
$$\lim_{x\to c}\frac{f(x)}{g(x)} = \frac{\lim_{x\to c} f(x)}{\lim_{x\to c} g(x)} = \frac{f(c)}{g(c)},$$
что означает непрерывность функции $\frac{f(x)}{g(x)}$ в точке $c$. $\square$`,
    shortProof: String.raw`Так как $\lim_{x\to c} f(x) = f(c)$ и $\lim_{x\to c} g(x) = g(c)$, по свойству 8.2 (пределы арифметических комбинаций) сразу получаем $\lim_{x\to c}(f+g) = f(c)+g(c)$ и $\lim_{x\to c}(fg) = f(c)g(c)$. Для частного при $g(c) \neq 0$ сначала по теореме 12.2 (о стабилизации знака) находим окрестность $c$, где $g(x) \neq 0$ (чтобы дробь была определена), а затем применяем свойство 8.2 (п. 3): $\lim_{x\to c} f(x)/g(x) = f(c)/g(c)$.`,
  },
];
