# Errores intencionales de accesibilidad

**SOLO PARA EL DOCENTE** — Este archivo NO debe subirse al repo público.

Esta página contiene 6 problemas de accesibilidad intencionales que los estudiantes deben descubrir con axe DevTools. Los estudiantes solo necesitan encontrar 3, pero la página tiene 6 deliberados para que diferentes parejas puedan encontrar diferentes problemas.

---

## 1. Imagen sin atributo alt

**Ubicación:** Hero (sección principal), primera sección de la página
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<img src="/hero-illustration.svg" width={480} height={360} className="w-full max-w-md drop-shadow-xl" />
```

**Qué detecta axe:** "Images must have alternative text" (regla `image-alt`)
**Solución:** Agregar `alt="Ilustración de estudiantes aprendiendo tecnología"` o `alt=""` si es decorativa
**Criterio WCAG:** 1.1.1 Non-text Content (Nivel A)

---

## 2. Input de email sin label accesible

**Ubicación:** Formulario de suscripción al final de la página
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<input
  type="email"
  placeholder="Ingresa tu correo"
  className="..."
/>
```

**Qué detecta axe:** "Form elements must have labels" (regla `label`)
**Solución:**
```jsx
<label htmlFor="email">Correo electrónico</label>
<input id="email" type="email" placeholder="Ingresa tu correo" ... />
```
o usar `aria-label="Correo electrónico"`
**Criterio WCAG:** 1.3.1 Info and Relationships (Nivel A) — 4.1.2 Name, Role, Value (Nivel A)

---

## 3. Botón de búsqueda sin nombre accesible

**Ubicación:** Header (barra superior), junto al botón "Iniciar sesión"
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<button className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-indigo-700">
  <Search className="h-5 w-5" />
</button>
```

**Qué detecta axe:** "Buttons must have discernible text" (regla `button-name`)
**Solución:** Agregar `aria-label="Buscar"`
**Criterio WCAG:** 4.1.2 Name, Role, Value (Nivel A)

---

## 4. Contraste insuficiente

**Ubicación:** Pie de la imagen del hero (caption descriptivo)
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<p className="mt-3 text-sm text-gray-300">Ilustración generada con fines educativos</p>
```

**Qué detecta axe:** "Elements must have sufficient color contrast" (regla `color-contrast`)
**Problema:** `text-gray-300` (#d1d5db) sobre fondo blanco tiene un ratio de contraste de ~3.0:1, insuficiente para texto pequeño (mínimo WCAG AA es 4.5:1)
**Solución:** Usar `text-gray-600` o más oscuro (`text-gray-700`)
**Criterio WCAG:** 1.4.3 Contrast (Minimum) (Nivel AA)

---

## 5. Label no asociado al input

**Ubicación:** Formulario de suscripción, campo "Nombre"
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<label className="mb-1 block text-sm font-medium text-white">Nombre</label>
<input type="text" placeholder="Tu nombre" className="..." />
```

**Qué detecta axe:** "Form elements must have labels" (regla `label`) — específicamente, labels deben estar asociados programáticamente
**Problema:** El `<label>` no tiene `htmlFor` y el `<input>` no tiene `id` — la asociación es solo visual
**Solución:**
```jsx
<label htmlFor="nombre">Nombre</label>
<input id="nombre" type="text" ... />
```
**Criterio WCAG:** 1.3.1 Info and Relationships (Nivel A) — 4.1.2 Name, Role, Value (Nivel A)

---

## 6. Enlace con icono sin nombre accesible

**Ubicación:** Encabezado de la sección "Cursos destacados", flecha a la derecha
**Archivo:** `app/page.tsx`
**Código aproximado:**
```jsx
<a href="#cursos" className="hidden items-center gap-1 text-indigo-700 hover:text-indigo-900 sm:flex">
  <ArrowRight className="h-5 w-5" />
</a>
```

**Qué detecta axe:** "Links must have discernible text" (regla `link-name`)
**Solución:** Agregar `aria-label="Ver todos los cursos"`
**Criterio WCAG:** 2.4.4 Link Purpose (In Context) (Nivel A) — 4.1.2 Name, Role, Value (Nivel A)

---

## Resumen

| # | Tipo | WCAG | Detectado por axe |
|---|------|------|-------------------|
| 1 | Imagen sin alt | 1.1.1 (A) | image-alt |
| 2 | Input email sin label | 1.3.1 (A) / 4.1.2 (A) | label |
| 3 | Botón sin nombre | 4.1.2 (A) | button-name |
| 4 | Contraste insuficiente | 1.4.3 (AA) | color-contrast |
| 5 | Label no asociado | 1.3.1 (A) / 4.1.2 (A) | label |
| 6 | Enlace sin nombre | 2.4.4 (A) / 4.1.2 (A) | link-name |

Los estudiantes deben encontrar **al menos 3** de estos 6 problemas.
