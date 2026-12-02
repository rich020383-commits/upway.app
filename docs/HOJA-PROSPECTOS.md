# Hoja de prospectos — Copiar a Excel o Google Sheets

**Objetivo:** 120 contactos iniciales, depurados a 60-70 objetivos reales.

## Columnas obligatorias

| Columna | Descripción | Ejemplo |
|---|---|---|
| `id` | Número correlativo | 1 |
| `entidad` | Nombre de la clínica, IPS, odontología, veterinaria | Clínica Dental Norte |
| `ciudad` | Ciudad donde está ubicada | Bogotá |
| `direccion` | Dirección física (para visita puerta a puerta) | Cra 15 # 93-45 |
| `telefono` | Teléfono fijo con prefijo 601 | 6012345678 |
| `nombre_contacto` | Gerente, administrador o encargado de agendamiento | María López |
| `cargo` | Puesto del contacto | Gerente |
| `fuente` | De dónde salió el contacto | REPS / Google Maps / Gremio |
| `prioridad` | A, B o C (ver matriz A/B/C) | B |
| `estado` | Nuevo, contactado, agenda, siguió, no contesta, excluido RNE | Nuevo |
| `ultimo_contacto` | Fecha del último intento | 2026-02-12 |
| `notas` | Cualquier observación útil | Recepcionista amable, gerente viaja los lunes |

## Ejemplo de 3 filas ya llenas

| id | entidad | ciudad | direccion | telefono | nombre_contacto | cargo | fuente | prioridad | estado | ultimo_contacto | notas |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Clinica Sonrisa | Bogota | Cra 15 # 93-45 | 6012345678 | Maria Lopez | Gerente | REPS | B | Nuevo | | |
| 2 | Odontologia Centro | Bogota | Cl 72 # 11-20 | 6018765432 | Carlos Ruiz | Dueno | Google Maps | C | Nuevo | | |
| 3 | Veterinaria Patitas | Bogota | Av 19 # 60-10 | 6011122334 | Ana Martinez | Recepcion | Google Maps | C | Nuevo | | |

## Cómo construirla (en este orden)

1. **REPS (Registro Especial de Prestadores de Salud):** Consulta pública. Busca IPS de consulta externa con 3 a 15 sedes en tu ciudad.
2. **Google Maps:** Busca "IPS", "centro médico", "clínica odontológica", "laboratorio clínico", "veterinaria" en tu ciudad.
3. **Directorios de gremios locales:** Colegios médicos, odontológicos, veterinarios de tu ciudad.

## Cómo depurar (descarte obligatorio)

Descarta de la lista:
- Entidades que no contestan teléfono.
- Entidades de una sola sede (menos volumen, menos decisión rápida).
- Entidades que ya tienen call center propio.
- Números en el RNE de la CRC (excluidos).

**Resultado esperado:** 60 a 70 objetivos reales de los 120 iniciales.

## Orden de llamada

Llama primero por facilidad de acceso, no por tamaño. Empieza por las que están a menos de 20 minutos de tu casa: la primera reunión se gana en persona.

## Prioridad A/B/C (ver documento MATRIZ-ABC-COMPUERTA.md)

- **A:** Cuentas grandes. Primer toque de Sophie, segundo y tercero humano.
- **B:** Medianas. Primer y segundo toque de Sophie.
- **C:** Pequeñas e intermedias. Primer y segundo toque de Sophie.