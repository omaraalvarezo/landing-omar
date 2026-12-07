---
checked: 2026-12-07
task: "Alegra es un software de facturación, contabilidad, punto de venta y nómina para pymes, con funciones de IA. La página de precios de Colombia, abierta el 7 dic 2026, separa cuatro productos. Facturación electrónica no incluye el módulo contable. Contabilidad suma ese módulo, inventario y bancos. Alegra Bot, en esa página, está en todos los planes de Contabilidad, sin costo aparte: factura, arma tableros y trabaja con el equipo, y tú confirmas antes de guardar. Para una pyme la tarea no es dejar que el bot emita la factura solo. Sirve, si acaso, para registrar un ingreso que ya ocurrió y revisar el borrador antes de guardarlo. La prueba es de 15 días, sin tarjeta. Los precios de esta ficha son de Colombia. Otro país tiene otra página."
useCase:
  sector: servicios
  title: La factura del trabajo que ya se hizo
  steps:
    - "Elige Facturación si solo vas a facturar, o Contabilidad si también llevas el inventario y los bancos. No mezcles los precios de los dos productos."
    - "Prueba 15 días sin tarjeta, con un trabajo que ya terminaste y cuyo precio ya está en tu lista."
    - "Si subes la foto de un documento para que Alegra lo registre, compara el monto y el tercero con el papel antes de guardar. El bot pide confirmación."
    - "No dejes que una sugerencia complete un ítem, un impuesto o un cliente que no está en el documento."
    - "El certificado digital está titulado como gratis e incluido. La misma página muestra 0 al lado de 150.000 al año. Esta ficha no cobra el certificado a 150.000 porque no queda dicho a qué corresponde esa cifra."
limits:
  - "Facturación electrónica, el 7 dic 2026, en pago mensual: Emprendedor 17.900 pesos, Pyme 49.900, Pro 99.900 y Plus 179.900. El tope de ingresos mensuales es de 10, 40, 180 y 500 millones de pesos, en ese orden. Los usuarios con acceso son 1, 2, 3 y 5, más un usuario para el contador. Todos dicen incluir Alegra IA. No incluyen el módulo contable."
  - "El pago anual de un usuario nuevo tiene 25 por ciento de descuento el primer año. En Facturación Emprendedor la página muestra 13.425 pesos al mes, facturados 161.100 al año. Quien ya es cliente renueva el anual con 10 por ciento. La portada, el mismo día, dice en su FAQ un 10 por ciento anual y 16.110 pesos al mes con pago anual para facturación. Esa cifra no coincide con la página de precios. Esta ficha usa la página de precios."
  - "Contabilidad, en pago mensual: Emprendedor 74.900 pesos, Pyme 163.900, Pro 250.900 y Plus 319.900, con los mismos topes de ingresos. Los usuarios son 1, 2, 3 y 8, más el contador. Las bodegas son 1, 2, 10 y 100. El anual nuevo de Emprendedor muestra 56.175 pesos al mes, facturados 674.100 al año. La FAQ de la portada dice 67.410 pesos al mes con pago anual. Tampoco coincide. El mensual de 74.900 sí está en las dos páginas."
  - "POS, en pago mensual: Emprendedor 25.900, Pyme 79.900, Pro 139.900 y Plus 199.900. Nómina, por número de empleados: de 1 a 10 sale a 29.900 al mes, de 11 a 20 a 69.000, de 21 a 45 a 139.000 y de 46 a 90 a 259.000. La FAQ de la portada pone el anual de entrada de POS en 23.310 y el de nómina en 26.910. La página de precios muestra, para un usuario nuevo, 19.425 y 22.425 al mes. Se cita la página de precios."
  - "La página dice que la usan más de 40.000 empresas en Colombia. También muestra un 95 por ciento de reducción de errores y más de 50.000 tareas hechas con IA. Son cifras de Alegra. Este sitio no las auditó y no las ofrece como resultado de otro negocio. La foto de un documento no reemplaza leer el monto."
alternatives:
  - tool: notion
    when: "si lo que falta es la ficha del trabajo y el estado, no una factura electrónica ante la DIAN."
  - tool: jotform
    when: "si solo necesitas un formulario para que el cliente deje los datos, y la factura la emites en otra parte."
  - tool: chatgpt
    when: "si el encargo es redactar el mensaje de cobro con el monto que tú pegas, y no registrar la factura."
beforePaying:
  - "Haz la prueba de 15 días con tres documentos reales y compara cada monto antes de guardar. Si el registro cambia una cifra, el plan no lo arregla solo."
  - "Anota el mensual que vas a usar, leído el 7 dic 2026 en la página de precios de Colombia. No copies los 16.110 ni los 67.410 de la FAQ de la portada: ese día no coincidían con el anual de la página de precios."
  - "No des por hecho el 25 por ciento si ya eres cliente. La página lo reserva al primer año de un usuario nuevo. La renovación anual que escribe es del 10 por ciento."
  - "No emitas una factura de un trabajo que no se hizo. Confirmar antes de guardar es el paso que la propia página deja en tus manos."
sources:
  - name: la portada de Alegra Colombia
    url: https://www.alegra.com/colombia/
  - name: la página de precios de Alegra Colombia
    url: https://www.alegra.com/colombia/precios/
---
