import type { TestDefinition, TestFormulation } from '../types';

export const TEST_DEFINITIONS: TestDefinition[] = [
  {
    id: 'def-sup',
    order: 1,
    title: 'Точная верхняя грань (супремум)',
    textbookRef: 'Опр. 2.1, стр. 9',
    content: String.raw`**Точной верхней гранью (супремумом)** множества $X \subset \mathbb{R}$ называют наименьшую из верхних граней множества $X$, т. е. такое число $\beta \in \mathbb{R}$, что:
$$\forall x \in X \implies x \leqslant \beta; \qquad \forall \gamma < \beta\ \exists \bar{x} \in X : \bar{x} > \gamma.$$
Обозначают $\sup X$. (Если $X$ не ограничено сверху, полагают $\sup X = +\infty$.)`,
  },
  {
    id: 'def-seq-limit',
    order: 2,
    title: 'Предел последовательности',
    textbookRef: 'Опр. 3.1, стр. 21',
    content: String.raw`Последовательность $(a_n)$ называется **сходящейся**, если существует число $a \in \mathbb{R}$ такое, что:
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) > 0 : \forall n \in \mathbb{N},\ n \geqslant n_0(\varepsilon) \implies |a_n - a| \leqslant \varepsilon.$$
Число $a$ называется **пределом последовательности** $(a_n)$ и обозначается $a = \lim_{n \to \infty} a_n$ (или $a_n \xrightarrow[n\to\infty]{} a$).`,
  },
  {
    id: 'def-cauchy-seq',
    order: 3,
    title: 'Фундаментальная последовательность',
    textbookRef: 'Опр. 5.1, стр. 33',
    content: String.raw`Последовательность $(a_n)$ называется **фундаментальной**, если:
$$\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n, m \geqslant n_0(\varepsilon) \implies |a_n - a_m| \leqslant \varepsilon.$$
(Эквивалентная запись, Зам. 5.1: $\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n \geqslant n_0(\varepsilon),\ \forall p \in \mathbb{N} \implies |a_n - a_{n+p}| \leqslant \varepsilon$.)`,
  },
  {
    id: 'def-e',
    order: 4,
    title: 'Число e',
    textbookRef: 'п. 4, стр. 32–33',
    content: String.raw`Число **$e$** определяется как предел возрастающей и ограниченной сверху (меньше $3$) последовательности $a_n = \left(1 + \frac{1}{n}\right)^n$:
$$e := \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = 2{,}71828\ldots$$
Число $e$ является иррациональным.`,
  },
  {
    id: 'def-func-limit',
    order: 5,
    title: 'Предел функции',
    textbookRef: 'п. 7, стр. 43',
    content: String.raw`Пусть функция $f$ определена в проколотой $\Delta$-окрестности $U_\Delta(c) \setminus \{c\}$ точки $c$ ($U_\Delta(c) = \{x \in \mathbb{R} : |x - c| \leqslant \Delta\},\ \Delta > 0$). Число $A \in \mathbb{R}$ называется **пределом функции** $f$ при $x \to c$, если:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ 0 < |x - c| \leqslant \delta(\varepsilon) \implies |f(x) - A| \leqslant \varepsilon.$$
Обозначают $\lim_{x \to c} f(x) = A$.`,
  },
  {
    id: 'def-continuity',
    order: 6,
    title: 'Непрерывность функции',
    textbookRef: 'п. 12, стр. 58–61',
    content: String.raw`Функция $f(x)$, определённая на отрезке $U_\Delta(c) = [c - \Delta, c + \Delta]$ ($\Delta > 0$), называется **непрерывной в точке $c$**, если $\lim_{x \to c} f(x) = f(c)$, т. е.:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x \in U_\Delta(c),\ |x - c| \leqslant \delta(\varepsilon) \implies |f(x) - f(c)| \leqslant \varepsilon.$$
(Эквивалентно: $\lim_{\Delta x \to 0} \Delta y = 0$.) Функция непрерывна на промежутке $|a, b|$, если она непрерывна в каждой внутренней точке и односторонне непрерывна в принадлежащих промежутку концах.`,
  },
  {
    id: 'def-uniform-cont',
    order: 7,
    title: 'Равномерная непрерывность функции',
    textbookRef: 'п. 18, стр. 80',
    content: String.raw`Функция $f : |a, b| \to \mathbb{R}$ называется **равномерно непрерывной** на промежутке $|a, b|$, если величина $\delta(\varepsilon) > 0$ выбирается *не зависящей от точки $x'$*:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x', x'' \in |a, b|,\ |x'' - x'| \leqslant \delta(\varepsilon) \implies |f(x'') - f(x')| \leqslant \varepsilon.$$`,
  },
  {
    id: 'def-derivative',
    order: 8,
    title: 'Производная',
    textbookRef: 'Опр. 19.1, стр. 82',
    content: String.raw`Пусть $y = f(x)$ определена в некоторой окрестности точки $x_0$. **Производной** функции $f$ в точке $x_0$ называется предел
$$f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}.$$
Если предел конечен — говорят о конечной производной; если бесконечен — полагают $f'(x_0) = \infty$; если не существует — производной в $x_0$ нет.`,
  },
  {
    id: 'def-differential',
    order: 9,
    title: 'Дифференциал',
    textbookRef: 'Опр. 21.1, стр. 89',
    content: String.raw`Функция $y = f(x)$ называется **дифференцируемой** в точке $c$, если существует постоянная $A \in \mathbb{R}$ такая, что
$$\Delta y = A\Delta x + o(\Delta x), \qquad \Delta x \to 0,$$
где $\Delta y = f(c + \Delta x) - f(c)$. Величина $df(c) := A\Delta x = A\,dx$ (при $dx = \Delta x$) называется **дифференциалом** функции $f$ в точке $c$. По критерию дифференцируемости (Т. 21.1) $A = f'(c)$ и $df(c) = f'(c)\,dx$.`,
  },
  {
    id: 'def-stationary',
    order: 10,
    title: 'Стационарная точка',
    textbookRef: 'п. 26, стр. 111',
    content: String.raw`Точка $x_0$ называется **стационарной точкой** функции $f$, если
$$f'(x_0) = 0.$$`,
  },
  {
    id: 'def-local-extremum',
    order: 11,
    title: 'Точка локального экстремума',
    textbookRef: 'п. 26, стр. 110',
    content: String.raw`Пусть $x_0$ — внутренняя точка промежутка $|a, b|$:
- **локальный максимум:** $\exists \delta > 0 : \forall x \in (x_0 - \delta, x_0 + \delta) \implies f(x) \leqslant f(x_0)$ (строгий: $f(x) < f(x_0)$ при $x \neq x_0$);
- **локальный минимум:** $\exists \delta > 0 : \forall x \in (x_0 - \delta, x_0 + \delta) \implies f(x) \geqslant f(x_0)$ (строгий: $f(x) > f(x_0)$ при $x \neq x_0$).

Все такие точки называют **точками локального экстремума**.`,
  },
  {
    id: 'def-convex',
    order: 12,
    title: 'Выпуклая функция',
    textbookRef: 'Опр. 30.1, стр. 127',
    content: String.raw`Функция $f : |a, b| \to \mathbb{R}$ называется **выпуклой**, если для любых $x_0, x_1 \in |a, b|$ ($x_0 \neq x_1$) и любых $\tau \in (0, 1)$ выполняется неравенство:
$$f\bigl(x_0 + \tau(x_1 - x_0)\bigr) \leqslant f(x_0) + \tau\bigl(f(x_1) - f(x_0)\bigr).$$
(Замена знака $\leqslant$ на $<$, $\geqslant$, $>$ даёт определения *строго выпуклой*, *вогнутой* и *строго вогнутой* функции соответственно.)`,
  },
  {
    id: 'def-inflection',
    order: 13,
    title: 'Точка перегиба',
    textbookRef: 'Опр. 31.1, стр. 131',
    content: String.raw`Точка $x_0$ называется **точкой перегиба** функции $f : (x_0 - \delta, x_0 + \delta) \to \mathbb{R}$ ($\delta > 0$), если:
1. $x_0$ — точка непрерывности функции $f$;
2. существует конечная или бесконечная (определённого знака) производная $f'(x_0)$;
3. $f$ строго выпукла на одном из интервалов $(x_0 - \delta, x_0)$, $(x_0, x_0 + \delta)$ и строго вогнута на другом.`,
  },
  {
    id: 'def-asymptotes',
    order: 14,
    title: 'Асимптоты',
    textbookRef: 'Опр. 33.1–33.2, стр. 138–139',
    content: String.raw`- **Вертикальная асимптота:** прямая $x = x_0$ называется левосторонней (правосторонней) вертикальной асимптотой, если $\lim_{x \to x_0 - 0} f(x) = \infty$ (соответственно $\lim_{x \to x_0 + 0} f(x) = \infty$); двусторонней — если выполнены оба условия.
- **Наклонная асимптота:** прямая $y = \alpha x + \beta$ называется правосторонней (левосторонней) наклонной асимптотой при $x \to +\infty$ ($x \to -\infty$), если
  $$\lim_{x \to +\infty} (f(x) - \alpha x - \beta) = 0 \qquad \left(\text{соответственно } \lim_{x \to -\infty} (f(x) - \alpha x - \beta) = 0\right).$$
  При $\alpha = 0$ асимптота называется *горизонтальной*.`,
  },
  {
    id: 'def-indef-integral',
    order: 15,
    title: 'Неопределённый интеграл',
    textbookRef: 'Опр. 23.1, стр. 98',
    content: String.raw`Совокупность всех первообразных для функции $f(x)$, $x \in |a, b|$ (т. е. функций $F$ с $F'(x) = f(x)\ \forall x \in |a, b|$), называется **неопределённым интегралом** от $f$ и обозначается
$$\int f(x)\,dx = F(x) + C,$$
где $C \in \mathbb{R}$ — произвольная постоянная.`,
  },
  {
    id: 'def-def-integral',
    order: 16,
    title: 'Определённый интеграл (Римана)',
    textbookRef: 'Опр. 35.1, стр. 143',
    content: String.raw`Функция $f : [a, b] \to \mathbb{R}$ называется **интегрируемой по Риману** на $[a, b]$, если существует число $I \in \mathbb{R}$ такое, что:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall \{x_k\}_{k=0}^n\ (\delta\{x_k\} \leqslant \delta(\varepsilon)),\ \forall \xi_k \in [x_{k-1}, x_k] \implies \left|\sum_{k=1}^{n} f(\xi_k)\Delta x_k - I\right| \leqslant \varepsilon.$$
Число $I = \int_a^b f(x)\,dx$ называется **определённым интегралом Римана**.`,
  },
  {
    id: 'def-oscillation',
    order: 17,
    title: 'Колебание функции',
    textbookRef: 'п. 18, стр. 81',
    content: String.raw`**Колебанием функции** $f$ на промежутке $|\alpha, \beta|$ называется величина
$$\omega(f, |\alpha, \beta|) = \sup_{x_1, x_2 \in |\alpha, \beta|} |f(x_1) - f(x_2)|.$$
Колебанием функции $f$, соответствующим разбиению $\{x_k\}_{k=0}^n$ отрезка $[a, b]$, называется $W(f, \{x_k\}) = \max_{1 \leqslant k \leqslant n} \omega(f, [x_{k-1}, x_k])$.`,
  },
  {
    id: 'def-int-oscillation',
    order: 18,
    title: 'Интегральное колебание',
    textbookRef: 'п. 40, стр. 166',
    content: String.raw`**Интегральным колебанием** функции $f : [a, b] \to \mathbb{R}$ по разбиению $\{x_k\}_{k=0}^n$ отрезка $[a, b]$ называется величина
$$\Omega(f, \{x_k\}) := \sum_{k=1}^{n} \omega(f, [x_{k-1}, x_k])\Delta x_k, \qquad \text{где } \omega(f, [x_{k-1}, x_k]) = \sup_{\xi, \eta \in [x_{k-1}, x_k]} |f(\xi) - f(\eta)|.$$`,
  },
  {
    id: 'def-jordan',
    order: 19,
    title: 'Измеримость по Жордану',
    textbookRef: 'п. 39, стр. 154–155',
    content: String.raw`Для фигуры (непустого ограниченного множества на $Oxy$) $\Phi$ вводятся нижняя и верхняя площади по вписанным ($P_* \subset \Phi$) и описанным ($\Phi \subset P^*$) простым фигурам:
$$s_* = \sup_{P_* \subset \Phi} \{\operatorname{пл.} P_*\}, \qquad s^* = \inf_{\Phi \subset P^*} \{\operatorname{пл.} P^*\}.$$
Если $s_* = s^*$, фигура $\Phi$ называется **измеримой по Жордану**, а число $s = s_* = s^*$ — её **площадью** ($\operatorname{пл.} \Phi$).`,
  },
  {
    id: 'def-rectifiable',
    order: 20,
    title: 'Спрямляемость кривой',
    textbookRef: 'п. 39, стр. 163',
    content: String.raw`Пусть $l$ — простая кривая, заданная параметрически $x = x(t),\ y = y(t),\ t \in [a, b]$. Кривая $l$ называется **спрямляемой**, если величина $\sup\{\operatorname{дл.} L\}$ конечна, где супремум берётся по всем вписанным в $l$ ломаным $L = M_0 M_1 \dots M_n$ ($M_k = (x(t_k), y(t_k))$). Величина $\operatorname{дл.} l := \sup\{\operatorname{дл.} L\}$ называется **длиной кривой**.`,
  },
  {
    id: 'def-remarkable-limits',
    order: 21,
    title: 'Замечательные пределы',
    textbookRef: 'Т. 10.1–10.2, 16.1–16.3, стр. 53–56, 76–77',
    content: String.raw`1. **Тригонометрический:** $\displaystyle \lim_{x \to 0} \frac{\sin x}{x} = 1$.
2. **Показательно-степенной:** $\displaystyle \lim_{x \to 0} (1 + x)^{1/x} = e$.
3. **Логарифмический:** $\displaystyle \lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$.
4. **Показательный:** $\displaystyle \lim_{x \to 0} \frac{e^x - 1}{x} = 1$.
5. **Степенной ($\mu \in \mathbb{R}$):** $\displaystyle \lim_{x \to 0} \frac{(1 + x)^\mu - 1}{x} = \mu$.

*(Обобщения для любой бесконечно малой $\alpha(x) \to 0$, $\alpha(x) \neq 0$ в проколотой окрестности $c$, приведены на стр. 179–180.)*`,
    erratum: {
      id: 'td-rem-e1',
      location: 'Стр. 179, обобщение 2-го замечательного предела',
      severity: 'typo',
      text: String.raw`В учебнике записано $\lim_{x \to c} (1 + (\alpha(x))^{1/\alpha(x)} = e$ (лишняя открывающая скобка и показатель не над всей суммой).`,
      correction: String.raw`Верная запись: $\lim_{x \to c} \bigl(1 + \alpha(x)\bigr)^{1/\alpha(x)} = e$.`,
    },
  },
  {
    id: 'def-taylor-expansions',
    order: 22,
    title: 'Разложения eˣ, sin x, cos x, ln(1+x), (1+x)ᵐ по формуле Тейлора',
    textbookRef: 'п. 28, стр. 122–123',
    content: String.raw`При $x \to 0$ (формула Маклорена с остаточным членом в форме Пеано):
1. $e^x = 1 + \dfrac{x}{1!} + \dfrac{x^2}{2!} + \dots + \dfrac{x^n}{n!} + o(x^n)$.
2. $\sin x = x - \dfrac{x^3}{3!} + \dots + \dfrac{(-1)^n x^{2n+1}}{(2n+1)!} + o(x^{2n+2})$.
3. $\cos x = 1 - \dfrac{x^2}{2!} + \dots + \dfrac{(-1)^n x^{2n}}{(2n)!} + o(x^{2n+1})$.
4. $\ln(1 + x) = x - \dfrac{x^2}{2} + \dots + \dfrac{(-1)^{n-1} x^n}{n} + o(x^n)$.
5. $(1 + x)^\mu = 1 + \dfrac{\mu x}{1!} + \dots + \dfrac{\mu(\mu - 1)\dots(\mu - n + 1)}{n!} x^n + o(x^n)$ ($\mu \in \mathbb{R}$).`,
  },
  {
    id: 'def-ibp',
    order: 23,
    title: 'Формула интегрирования по частям (неопред. и опред. интегралы)',
    textbookRef: 'п. 23, стр. 101; п. 38.3, стр. 153',
    content: String.raw`Пусть функции $u, v$ непрерывно дифференцируемы (на промежутке $|a, b|$ / отрезке $[a, b]$):
- **Неопределённый интеграл:**
  $$\int u(x)v'(x)\,dx = u(x)v(x) - \int v(x)u'(x)\,dx \qquad \left(\int u\,dv = uv - \int v\,du\right).$$
- **Определённый интеграл Римана:**
  $$\int_a^b u(x)v'(x)\,dx = u(x)v(x)\Big|_a^b - \int_a^b v(x)u'(x)\,dx.$$`,
  },
  {
    id: 'def-param-deriv',
    order: 24,
    title: 'Производная параметрически заданной функции',
    textbookRef: 'п. 22, стр. 97',
    content: String.raw`Если функция $y = y(t(x))$ задана параметрически уравнениями $x = x(t),\ y = y(t),\ t \in T$ (при наличии обратной функции $t = t(x)$, конечных $x'_t, y'_t$ и $x'_t \neq 0$), то её производная равна:
$$y'_x = \frac{y'_t}{x'_t}, \qquad x = x(t),\ t \in T.$$
Вторая производная:
$$y''_{x^2} = \frac{(y'_x)'_t}{x'_t} = \frac{\left(\frac{y'_t}{x'_t}\right)'_t}{x'_t}, \qquad x = x(t).$$`,
  },
  {
    id: 'def-wallis-stirling',
    order: 25,
    title: 'Формулы Валлиса и Стирлинга',
    textbookRef: 'Л. 41.1–41.2, Т. 41.1–41.2, п. 41, стр. 172–176',
    content: String.raw`**Формула Валлиса (Теорема 41.1, стр. 173):**
$$\lim_{m \to \infty} \frac{(m!)^2\, 2^{2m}}{(2m)!\,\sqrt{m}} = \sqrt{\pi}.$$
*(Эквивалентно: $\pi = \lim_{m \to \infty} 2\cdot\dfrac{((2m)!!)^2}{(2m-1)!!\,(2m+1)!!}$. Получается из леммы 41.1: $\int_0^{\pi/2}\sin^{2m}x\,dx = \frac{(2m-1)!!}{(2m)!!}\frac{\pi}{2}$ и $\int_0^{\pi/2}\sin^{2m+1}x\,dx = \frac{(2m)!!}{(2m+1)!!}$.)*

**Формула Стирлинга (Теорема 41.2, стр. 176):**
$$n! \sim \sqrt{2\pi n}\left(\frac{n}{e}\right)^n, \qquad n \to \infty,$$
т. е. $\displaystyle \lim_{n \to \infty} \frac{n!}{\sqrt{2\pi n}\left(\frac{n}{e}\right)^n} = 1$.

*(Усиленная двусторонняя оценка, Лемма 41.2, стр. 174: $\sqrt{2\pi}\, n^{n+1/2} e^{-n} \leqslant n! \leqslant \sqrt{2\pi}\, n^{n+1/2} e^{-n + 1/(4n)}$.)*`,
  },
];

export const TEST_FORMULATIONS: TestFormulation[] = [
  {
    id: 1,
    title: 'Теорема о гранях',
    textbookRef: 'Теорема 2.1, стр. 10',
    statement: String.raw`Любое непустое ограниченное сверху множество $X \subset \mathbb{R}$ имеет точную верхнюю грань ($\sup X \in \mathbb{R}$), а любое непустое ограниченное снизу множество $X \subset \mathbb{R}$ — точную нижнюю грань ($\inf X \in \mathbb{R}$).`,
    linkedQuestionId: 4,
  },
  {
    id: 2,
    title: 'Критерий Коши предела последовательности и функции',
    textbookRef: 'Теорема 5.1, стр. 33; Теорема 8.1, стр. 47',
    statement: String.raw`- **Для последовательности (Т. 5.1):** последовательность $(a_n)$ сходится тогда и только тогда, когда она фундаментальна:
  $$\forall \varepsilon > 0\ \exists n_0(\varepsilon) : \forall n, m \geqslant n_0(\varepsilon) \implies |a_n - a_m| \leqslant \varepsilon.$$
- **Для функции (Т. 8.1):** функция $f : U_\Delta(c) \setminus \{c\} \to \mathbb{R}$ имеет конечный предел при $x \to c$ тогда и только тогда, когда
  $$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall x', x'' \in U_\Delta(c),\ 0 < |x' - c| \leqslant \delta(\varepsilon),\ 0 < |x'' - c| \leqslant \delta(\varepsilon) \implies |f(x') - f(x'')| \leqslant \varepsilon.$$`,
    linkedQuestionId: 12,
  },
  {
    id: 3,
    title: 'Критерий Гейне предела функции и непрерывности',
    textbookRef: 'Теорема 7.1, стр. 45; Теорема 12.1, стр. 59',
    statement: String.raw`- **Предел функции (Т. 7.1):** для того чтобы $f$, определённая в проколотой окрестности $c$, имела предел $A$ при $x \to c$, необходимо и достаточно, чтобы для любой последовательности $x_n \to c$, $x_n \neq c$, выполнялось $f(x_n) \to A$.
- **Непрерывность (Т. 12.1):** функция $f$ непрерывна в точке $c$ тогда и только тогда, когда для любой последовательности $x_n \to c$ (в области определения) выполняется $f(x_n) \to f(c)$.`,
    linkedQuestionId: 14,
  },
  {
    id: 4,
    title: 'Принцип выбора',
    textbookRef: 'Теорема 4.3, стр. 31',
    statement: String.raw`Из любой ограниченной числовой последовательности $(a_n)$ можно выбрать сходящуюся подпоследовательность $(a_{n_k})$.`,
    linkedQuestionId: 10,
  },
  {
    id: 5,
    title: 'Теорема о стабилизации знака',
    textbookRef: 'Теорема 12.2, стр. 61',
    statement: String.raw`Пусть функция $f$ определена на промежутке $|a, b|$ и непрерывна в точке $c \in |a, b|$. Если $f(c) \neq 0$, то существует окрестность точки $c$ (в $|a, b|$), в которой $f(x)$ принимает значения того же знака, что и $f(c)$.`,
    linkedQuestionId: 21,
  },
  {
    id: 6,
    title: 'Теорема Вейерштрасса',
    textbookRef: 'Теорема 17.2, стр. 79',
    statement: String.raw`Непрерывная функция $f : [a, b] \to \mathbb{R}$ достигает на отрезке $[a, b]$ своих наибольшего и наименьшего (экстремальных) значений (и, следовательно, ограничена на $[a, b]$ — Сл. 17.1).`,
    linkedQuestionId: 30,
  },
  {
    id: 7,
    title: 'Теорема Кантора',
    textbookRef: 'Теорема 18.1, стр. 80',
    statement: String.raw`Если функция $f$ непрерывна на отрезке $[a, b]$, то она равномерно непрерывна на этом отрезке.`,
    linkedQuestionId: 31,
  },
  {
    id: 8,
    title: 'Формула Тейлора с остаточным членом в форме Лагранжа и Пеано',
    textbookRef: 'Сл. 28.1, 28.3, стр. 120–121',
    statement: String.raw`Пусть $I$ — интервал, содержащий $x_0$, $T_n(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$, $R_n(x) = f(x) - T_n(x)$.
- **Форма Лагранжа (Сл. 28.1):** если $f \in D^{n+1}(I)$, то для каждого $x \in I$ существует $\theta = \theta(x, x_0) \in (0, 1)$ такое, что
  $$R_n(x) = \frac{f^{(n+1)}\bigl(x_0 + \theta(x - x_0)\bigr)}{(n+1)!}(x - x_0)^{n+1}.$$
- **Форма Пеано (Сл. 28.3):** если $f \in C^n(I)$ (достаточно $n$-кратной дифференцируемости в точке $x_0$), то
  $$R_n(x) = o\bigl((x - x_0)^n\bigr), \qquad x \to x_0.$$`,
    linkedQuestionId: 49,
  },
  {
    id: 9,
    title: 'Теорема о производной обратной функции',
    textbookRef: 'Теорема 19.3, стр. 85',
    statement: String.raw`Пусть функция $f(x)$ строго монотонна, непрерывна в некоторой окрестности $U_\delta(x_0)$ точки $x_0$ и имеет конечную производную $f'(x_0) \neq 0$. Тогда существует окрестность $V_{\delta_1}(y_0)$ точки $y_0 = f(x_0)$, в которой определена обратная функция $x = g(y)$, причём $g$ строго монотонна, непрерывна и $g'(y_0) = \dfrac{1}{f'(x_0)}$.`,
    linkedQuestionId: 36,
  },
  {
    id: 10,
    title: 'Теорема о производной сложной функции',
    textbookRef: 'Теорема 19.4, стр. 86',
    statement: String.raw`Если функции $x = \varphi(t)$ и $y = f(x)$ имеют в точках $t_0$ и $x_0 = \varphi(t_0)$ соответственно конечные производные $\varphi'(t_0)$ и $f'(x_0)$, то сложная функция $g(t) = f(\varphi(t))$ имеет конечную производную в точке $t_0$, причём $g'(t_0) = f'(x_0)\varphi'(t_0)$.`,
    linkedQuestionId: 37,
  },
  {
    id: 11,
    title: 'Правило Лопиталя',
    textbookRef: 'Теорема 27.1, стр. 116',
    statement: String.raw`Пусть $a \in \mathbb{R} \cup \{+\infty, -\infty\}$, $X_a$ — проколотая (возможно, односторонняя) окрестность точки $a$, и выполнены условия:
1. $f, g$ дифференцируемы на $X_a$;
2. $g(x) \neq 0,\ g'(x) \neq 0\ \forall x \in X_a$;
3. $\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = 0$ либо $\lim_{x \to a} f(x) = \lim_{x \to a} g(x) = \infty$;
4. существует предел $\lim_{x \to a} \frac{f'(x)}{g'(x)} = l \in \mathbb{R} \cup \{\infty\}$.

Тогда существует $\lim_{x \to a} \frac{f(x)}{g(x)} = l$.`,
    linkedQuestionId: 47,
  },
  {
    id: 12,
    title: 'Теоремы Ролля, Лагранжа, Коши',
    textbookRef: 'Т. 26.2, 26.3, 26.6, стр. 112–115',
    statement: String.raw`- **Теорема Ролля (Т. 26.2):** если $f \in C^0[a, b]$, дифференцируема на $(a, b)$ и $f(a) = f(b)$, то $\exists c \in (a, b) : f'(c) = 0$.
- **Теорема Лагранжа (Т. 26.3):** если $f \in C^0[a, b]$ и дифференцируема на $(a, b)$, то $\exists c \in (a, b) : f(b) - f(a) = f'(c)(b - a)$.
- **Теорема Коши (Т. 26.6):** если $f, g \in C^0[a, b]$, дифференцируемы на $(a, b)$ и $g'(x) \neq 0\ \forall x \in (a, b)$, то $g(b) \neq g(a)$ и $\exists c \in (a, b) : \dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$.`,
    linkedQuestionId: 43,
  },
  {
    id: 13,
    title: 'Необходимые условия интегрируемости',
    textbookRef: 'Т. 35.1, 35.2, стр. 143–144',
    statement: String.raw`- **Первое (Т. 35.1):** если $f$ интегрируема по Риману на $[a, b]$, то для любой последовательности разбиений $\{x_k^m\}$ с диаметрами $\delta_m \to 0$ и при любом выборе $\xi_k^m \in [x_{k-1}^m, x_k^m]$ интегральные суммы $\sigma_m \to \int_a^b f(x)\,dx$.
- **Второе (Т. 35.2):** если $f$ интегрируема по Риману на $[a, b]$, то $f$ ограничена на $[a, b]$.`,
    linkedQuestionId: 76,
  },
  {
    id: 14,
    title: 'Интегрируемость непрерывной функции',
    textbookRef: 'Теорема 36.2, стр. 147',
    statement: String.raw`Если функция $f : [a, b] \to \mathbb{R}$ непрерывна на отрезке $[a, b]$, то она интегрируема по Риману на $[a, b]$.`,
    linkedQuestionId: 79,
  },
  {
    id: 15,
    title: 'Необходимое условие Дарбу',
    textbookRef: 'Теорема 40.1, стр. 166',
    statement: String.raw`Если функция $f : [a, b] \to \mathbb{R}$ интегрируема по Риману на $[a, b]$, то:
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall \{x_k\}_{k=0}^n\ (\delta\{x_k\} \leqslant \delta(\varepsilon)) \implies \Omega(f, \{x_k\}) \leqslant \varepsilon.$$`,
    linkedQuestionId: 87,
  },
  {
    id: 16,
    title: 'Достаточное условие Дарбу',
    textbookRef: 'Теорема 40.2, стр. 167',
    statement: String.raw`Если для любого $\varepsilon > 0$ существует разбиение $\{x_k\}_{k=0}^n$ отрезка $[a, b]$ такое, что $\Omega(f, \{x_k\}) \leqslant \varepsilon$, то функция $f$ интегрируема по Риману на отрезке $[a, b]$.`,
    linkedQuestionId: 88,
  },
  {
    id: 17,
    title: 'Теорема о длине кривой',
    textbookRef: 'Теорема 39.2, стр. 163',
    statement: String.raw`Пусть кривая $l$, заданная параметрически $x = x(t),\ y = y(t),\ t \in [a, b]$, является простой и гладкой ($x, y \in C^1[a, b]$ и $(x')^2 + (y')^2 > 0$ на $(a, b)$). Тогда $l$ спрямляема и её длина вычисляется по формуле
$$\operatorname{дл.} l = \int_a^b \sqrt{(x'(t))^2 + (y'(t))^2}\,dt.$$`,
    linkedQuestionId: 92,
  },
  {
    id: 18,
    title: 'Теорема Барроу',
    textbookRef: 'п. 37.5, стр. 151',
    statement: String.raw`Пусть функция $f$ непрерывна на отрезке $[a, b]$. Тогда интеграл с переменным верхним пределом $F(x) = \int_a^x f(t)\,dt$ ($x \in [a, b]$) является первообразной для $f$, т. е. $F'(x) = f(x)\ \forall x \in [a, b]$ (на концах — односторонние производные).`,
    linkedQuestionId: 82,
  },
  {
    id: 19,
    title: 'Формула Ньютона–Лейбница',
    textbookRef: 'п. 38.1, стр. 152',
    statement: String.raw`Если функция $f$ непрерывна на отрезке $[a, b]$ и $F_1(x)$ — любая её первообразная на $[a, b]$, то
$$\int_a^b f(x)\,dx = F_1(x)\Big|_a^b = F_1(b) - F_1(a).$$`,
    linkedQuestionId: 83,
  },
  {
    id: 20,
    title: 'Критерий Коши интегрируемости',
    textbookRef: 'Теорема 36.1, стр. 145',
    statement: String.raw`Функция $f : [a, b] \to \mathbb{R}$ интегрируема по Риману на $[a, b]$ тогда и только тогда, когда
$$\forall \varepsilon > 0\ \exists \delta(\varepsilon) > 0 : \forall \{x_k\},\ \{z_r\}\ (\delta\{x_k\} \leqslant \delta(\varepsilon),\ \delta\{z_r\} \leqslant \delta(\varepsilon)),\ \forall \xi_k,\ \forall \eta_r \implies |\sigma - \tau| \leqslant \varepsilon.$$`,
    linkedQuestionId: 78,
  },
  {
    id: 21,
    title: 'Теорема о глобальном минимуме выпуклой функции',
    textbookRef: 'Теорема 32.1, стр. 135',
    statement: String.raw`Пусть $f : (a, b) \to \mathbb{R}$ — выпуклая дифференцируемая функция. Если $x_0 \in (a, b)$ — стационарная точка функции $f$ ($f'(x_0) = 0$), то $x_0$ — точка глобального минимума функции $f$ на интервале $(a, b)$.`,
    linkedQuestionId: 65,
  },
  {
    id: 22,
    title: 'Критерии монотонности дифференцируемой функции',
    textbookRef: 'Т. 29.1, 29.2, стр. 123–125',
    statement: String.raw`- **Нестрогая монотонность (Т. 29.1):** дифференцируемая функция $f : (a, b) \to \mathbb{R}$ возрастает (убывает) тогда и только тогда, когда $f'(x) \geqslant 0$ ($f'(x) \leqslant 0$) для всех $x \in (a, b)$.
- **Строгая монотонность (Т. 29.2):** $f : (a, b) \to \mathbb{R}$ строго возрастает (строго убывает) тогда и только тогда, когда $f'(x) \geqslant 0$ ($f'(x) \leqslant 0$) $\forall x \in (a, b)$ и $f'(x)$ не обращается в нуль тождественно ни на каком интервале $(\alpha, \beta) \subset (a, b)$.`,
    linkedQuestionId: 53,
  },
  {
    id: 23,
    title: 'Критерий выпуклости дифференцируемой функции',
    textbookRef: 'Теорема 30.1, стр. 128',
    statement: String.raw`Пусть функция $f : |a, b| \to \mathbb{R}$ дифференцируема. Для выпуклости функции $f$ на $|a, b|$ необходимо и достаточно, чтобы её производная $f'(x)$ была возрастающей (неубывающей) функцией на $|a, b|$.`,
    linkedQuestionId: 59,
  },
  {
    id: 24,
    title: 'Теорема о колебании непрерывной функции',
    textbookRef: 'Теорема 18.2, стр. 81',
    statement: String.raw`Пусть функция $f : [a, b] \to \mathbb{R}$ непрерывна, а $(\{x_k\}_m)$, $0 \leqslant k \leqslant n_m$, — последовательность разбиений отрезка $[a, b]$ с диаметрами $\delta_m \xrightarrow[m \to \infty]{} 0$. Тогда $W(f, \{x_k\}_m) \xrightarrow[m \to \infty]{} 0$.`,
    linkedQuestionId: 86,
  },
];
