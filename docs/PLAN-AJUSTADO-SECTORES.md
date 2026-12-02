# Plan de Ajuste — Upway como Contratista del Estado y Captación por SECOP

**Base:** Plan Venice IA + realidad del proyecto Upway (código en `c:\Users\ANDRES\Upway\upway-app`)  
**Enfoque:** Ser contratista viable del Estado, usar SECOP como canal de captación, expandir sectores.

---

## FASE 0 — DECISIONES Y LEGALIDAD ESTATAL (días 1 a 10)

1. **Confirmar identidad legal:** BARAKAH TECH HUB S.A.S. (NIT 902080128-8) ya está constituida. No crear SAS nueva.
2. **Verificar RUT:** Confirmar con el contador que la actividad 8220 (centros de llamadas) está inscrita. Si no, inscribirla en la DIAN.
3. **Régimen Simple:** Confirmar elegibilidad con el contador. Si aplica, inscribirse (impuesto unificado).
4. **Cuenta bancaria empresarial:** Abrir y separar finanzas personales de las de la empresa. Usar para recibir pagos de Bold (plataforma de pagos ya integrada en Upway).
5. **Registrarse en RUP (Registro Único de Proponentes):** Trámite en Cámara de Comercio de Bogotá. Requiere certificado de existencia y representación legal.
6. **Obtener certificado de microempresa:** También en Cámara de Comercio. Da puntaje preferencial en licitaciones estatales.
7. **Definir precio estatal:** Mantener el mismo que privado (piloto $1.800.000, mensual $3.500.000 hasta 800 llamadas), pero agregar cláusula de SLA y penales por incumplimiento de disponibilidad.

---

## FASE 1 — PRODUCTO Y MATERIALES ESTATALES (días 5 a 18)

8. **Contrato marco de servicios (plantilla estatal):** Crear documento con:
   - Alcance del servicio (voz IA, agendamiento, recordatorio, trazabilidad)
   - SLA: disponibilidad 99%, tiempo de respuesta < 30 segundos, horario 24/7
   - Penales: % de descuento por hora de inactividad no programada
   - Cláusula de datos: Responsable (entidad) vs Encargado (Upway), Ley 1581
   - Limitación de responsabilidad: Upway no da diagnóstico médico, solo agenda
   - Propiedad intelectual: Upway retiene la tecnología; la entidad tiene licencia de uso

9. **DPA modelo estatal:** Anexar al contrato marco. Incluir transferencia internacional (Telnyx, subprocesadores en EE.UU.) y derechos ARCO.

10. **One-pager estatal:** Documento de una página con:
   - Problema: teléfonos sin contestar, ciudadanos sin cita, colas presenciales
   - Solución: Sophie contesta 24/7, agenda trámites, deja evidencia auditable
   - Precio: piloto $1.800.000 / 30 días
   - Ventaja estatal: trazabilidad, grabación, cumplimiento Ley 1581, RUP/microempresa

11. **Actualizar landings para Estado:** Agregar sección "Para entidades públicas" en `/salud` y crear landing `/entidades-publicas` o `/alcaldias` con enfoque en atención ciudadana.

---

## FASE 2 — SECOP COMO INTELIGENCIA DE MERCADO (días 8 a 25)

12. **Monitorear SECOP II diariamente:** Buscar procesos publicados y planeados con estas palabras clave:
   - "atención ciudadana"
   - "call center"
   - "agendamiento de trámites"
   - "central telefónica"
   - "mesa de ayuda"
   - "servicio al ciudadano"

13. **Construir lista de 20 entidades objetivo:** Alcaldías pequeñas, hospitales públicos, EPS estatales, instituciones educativas. Columnas: entidad, ciudad, proceso SECOP, valor estimado, fecha de publicación, contacto.

14. **Filtrar por mínima cuantía:** Priorizar procesos bajo los umbrales de licitación pública (menos competencia, requisitos más bajos, pago más rápido).

15. **Identificar tomadores de decisión:** Secretarios de TIC, de Salud, de Educación, gerentes de ESE o hospitales públicos.

---

## FASE 3 — PILOTO PRIVADO PRIMERO (días 15 a 45)

16. **Conseguir 3 clientes privados antes de ir al Estado:** 1 IPS, 1 odontología, 1 veterinaria (o 1 alcaldía pequeña si ya tiene RUP).

17. **Ejecutar piloto de 30 días:** Configurar en 48 horas, medir citas confirmadas vs perdidas, entregar reporte semanal.

18. **Obtener referido escrito:** Cada cliente satisfecho da autorización para usar su caso en propuestas estatales.

---

## FASE 4 — PRIMER CONTRATO ESTATAL (días 40 a 75)

19. **Presentar oferta en SECOP II:** Usar la lista de 20 entidades. Empezar por procesos de mínima cuantía.

20. **Adjuntar en la oferta:**
   - Certificado de existencia y representación legal
   - Certificado de microempresa
   - RUP vigente
   - Contrato marco y DPA
   - One-pager estatal
   - Referidos privados (3 clientes con métricas)

21. **Cierre con fecha:** "¿Firmamos el piloto el lunes?" (mismo guion que privado, adaptado a entidad pública).

22. **Configurar en 48 horas:** Velocidad como diferencial frente a proveedores tradicionales lentos.

---

## FASE 5 — MÉTRICAS Y RENOVACIÓN (semanal, desde el piloto)

23. **Tres números cada viernes:**
   - Caja disponible (semanas de operación)
   - Costo de adquisición por cliente
   - Ingreso recurrente mensual (MRR)

24. **Reporte semanal al cliente (privado o público):**
   - Llamadas realizadas
   - Citas confirmadas
   - Citas perdidas antes vs después
   - Transferencias a humano
   - Tiempo promedio de atención

25. **Revisión a los 30 días:** "¿Seguimos a tarifa plena o ajustamos?" Convertir piloto en contrato de 6 meses con revisión de precio a los 3.

---

## FASE 6 — ESCALA Y PRECIO (día 75 en adelante)

26. **Subir precio cada 3 clientes nuevos** hasta que la tasa de cierre baje de 20%. Ese es el techo.

27. **Pedir referido con nombre y apellido** a cada cliente satisfecho (privado o estatal).

28. **Usar caso estatal en próximas ofertas:** "Gestión de atención ciudadana para Alcaldía X, Y llamadas atendidas, Z% reducción en colas".

---

## FASE 7 — SECTOR PÚBLICO ESPECÍFICO (día 60 en adelante, complementario)

29. **No perseguir contratos grandes inicialmente.** Apuntar a alcaldías pequeñas y procesos de mínima cuantía.

30. **Regla de oro con lo público:** nunca depender de un solo contrato; cobrar anticipo; los pagos llegan a 60-90 días.

31. **Diversificar sectores:** salud privada, odontología, veterinaria, atención ciudadana municipal, instituciones educativas, servicio técnico.

---

## ANEXO — CHECKLIST DIARIO DE VENTA (imprimir)

- [ ] 25 llamadas (privadas y públicas)
- [ ] 15 mensajes de WhatsApp
- [ ] 3 visitas presenciales (IPS, alcaldía, clínica)
- [ ] 2 correos (asunto: "Citas perdidas en [entidad]" o "Atención ciudadana en [alcaldía]")
- [ ] Actualizar hoja de prospectos (120 contacto objetivo)
- [ ] Revisar SECOP II para nuevos procesos
- [ ] Cerrar con 3 seguimientos agendados para mañana

*Métrica única:* reuniones efectivas por semana.  
Meta semana 1: 3 | Semana 4: 6 | Semana 8: 10

---

> **Nota:** Los pasos 1 al 10 y del 23 al 31 son idénticos para cualquier sector. Solo cambian las listas de prospectos (REPS para salud, SECOP II para Estado, Google Maps para odontología/veterinaria/inmobiliaria) y los guiones de venta (pasos 11-15, 22-24).