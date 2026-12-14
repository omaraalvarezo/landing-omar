---
checked: 2026-12-14
task: "Siigo es un sistema de facturación electrónica y administración en la nube para un negocio en Colombia. La portada, abierta el 14 dic 2026, dice que facilita la factura electrónica, la nómina, los impuestos y reportes, cumpliendo requisitos de la DIAN. La página de precios del mismo día, en siigo.com/precios-siigo, separa paquetes. Hay un plan de facturación en cero pesos con 5 documentos electrónicos al año. Los de pago muestran un valor al mes y otro al año. Donde la página lo anota, el pago es anual y el descuento es para un cliente nuevo. Para una pyme la tarea no es dejar que un agente emita la factura solo. Sirve, si acaso, para facturar un trabajo que ya cobraste, con el ítem y el monto que tú escribiste. El agente de consultas y la factura por WhatsApp con IA están descritos en esa página de precios. La línea de WhatsApp no la da Siigo."
useCase:
  sector: servicios
  title: La factura del trabajo que ya cobraste
  steps:
    - "Abre la página de precios de Colombia y elige el paquete por la cantidad de documentos que sí vas a emitir. No mezcles el plan de 24 con el de 120."
    - "El monto del ítem sale de tu carta o de tu orden, no del agente. Si el precio no está escrito, no se factura."
    - "Si vas a facturar por WhatsApp, pide la activación después de comprar, como dice la página. La línea no viene incluida de Siigo."
    - "El agente de consultas no reemplaza al contador. Una respuesta tributaria se contrasta con quien lleva tus impuestos."
    - "No uses un plan de otro país. Esta ficha leyó la página de Colombia."
limits:
  - "Facturación electrónica, en la página leída el 14 dic 2026, tiene un bloque en cero pesos: 5 documentos electrónicos al año, un usuario, Siigo Pay y notificación de cobranza por WhatsApp incluida con Siigo Pay. Facturación electrónica 24 muestra 9.992 pesos al mes y 119.900 pesos al año, 24 documentos, un usuario y el agente IA Actualícese, que resuelve consultas tributarias, contables, laborales y financieras con respaldo de Actualícese y da acceso a 5 contenidos premium. En ese bloque no vi la frase de descuento para cliente nuevo pegada al precio."
  - "Facturación electrónica WhatsApp 24 muestra 11.550 pesos al mes, 138.600 pesos al año y, al lado, 184.800 pesos al año con un 25 por ciento menos. La nota dice que el pago es anual y que el descuento es para un cliente nuevo. Incluye facturar desde WhatsApp con IA, con activación después de la compra, y aclara que la línea de WhatsApp no la suministra Siigo. También nombra un usuario administrador y una línea de celular."
  - "Facturación electrónica 120 muestra 22.493 pesos al mes, 269.910 pesos al año y 299.900 pesos al año con un 10 por ciento menos, para cliente nuevo, con 120 documentos y el mismo agente. WhatsApp 120 muestra 24.016 pesos al mes, 288.192 pesos al año y 364.800 pesos al año con un 21 por ciento menos. Facturación electrónica 1500 muestra 92.318 pesos al mes, 1.107.810 pesos al año y 1.230.900 pesos al año con un 10 por ciento menos."
  - "Facturación electrónica PRO muestra 57.068 pesos al mes, 684.810 pesos al año y 760.900 pesos al año con un 10 por ciento menos, para cliente nuevo. La página dice que incluye el plan anterior Facturación electrónica 1500 y, en otra línea, 500 documentos electrónicos al año. No elijo cuál de las dos cifras manda. También nombra causación con sugerencias al importar documentos de la DIAN, cotizaciones y cartera. Los SMS de cartera pueden tener costo de un tercero."
  - "Hay más paquetes en la misma página, entre ellos combinaciones con nómina. No los copio todos. Los pesos son de esa lectura del 14 dic 2026. Un asterisco de pago anual no convierte el valor al mes en un contrato mes a mes."
alternatives:
  - tool: alegra
    when: "si ya comparaste la facturación de Alegra en Colombia y quieres el otro programa, con el precio leído el día que pagues."
  - tool: whatsapp-business
    when: "si el aviso al cliente cabe en el chat y la factura electrónica la emites en otro lado, con el monto ya escrito."
  - tool: chatgpt
    when: "si el encargo es redactar un texto con datos que tú pegas y no emitir un documento ante la DIAN."
beforePaying:
  - "Anota el paquete por el número de documentos al año, no por el nombre más barato. El de 5 documentos está en cero pesos y no alcanza para un mes ocupado."
  - "No pagues el valor al mes creyendo que es un cobro mensual. Donde la página lo dice, el pago es anual y el descuento es para un cliente nuevo."
  - "No cuentes la factura por WhatsApp dentro del plan de 24 documentos sin WhatsApp. La línea no la da Siigo y la activación se pide después de comprar."
  - "No dejes que el agente IA Actualícese cierre un impuesto. Resuelve consultas y da acceso a contenidos. Quien responde ante la DIAN sigue siendo una persona."
sources:
  - name: la portada de Siigo Colombia
    url: https://www.siigo.com/
  - name: la página de precios de Siigo
    url: https://siigo.com/precios-siigo/
---
