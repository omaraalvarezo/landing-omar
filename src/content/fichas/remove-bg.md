---
checked: 2026-12-07
task: "remove.bg era una página para quitar el fondo de una foto. El 7 dic 2026 la portada responde 301 y abre el quitafondos de Canva, con una campaña de cierre en la dirección. La página de precios de remove.bg responde 301 y abre la página de precios de Canva. Un cliente automático recibió 403 al llegar a Canva, el mismo bloqueo de otras páginas de Canva. Por eso esta ficha no publica un precio nuevo. Los montos leídos el 26 oct 2026 ya no están en esa dirección y no se usan como cotización. Para una pyme la tarea sigue siendo concreta. La foto del carro, de la llanta o del producto tiene que seguir siendo esa, con la forma y los números iguales. El fondo limpio no puede inventar otro vehículo. No es un generador de avisos de carros que no están en el lote."
useCase:
  sector: taller
  title: El aviso de un usado con el mismo carro
  steps:
    - "Fotografía el carro que sí vas a vender, del ángulo que vas a publicar. No bajes el aviso de otro vendedor."
    - "Si quitas el fondo, compara color, forma y detalles con la foto original antes de publicar la imagen final."
    - "Si la placa no va en el aviso, recorta la foto de este carro. No la tapes con un parche que parezca otra placa."
    - "Si el resultado parece otro vehículo, descártalo. Publica la foto sin el fondo editado o vuelve a tomarla."
    - "El precio y el kilometraje viven en la ficha, no en el fondo. Si cambian, no dejes el número viejo pegado en la imagen."
limits:
  - "El 26 oct 2026 la página de precios de remove.bg mostraba un plan Personal y créditos. El 7 dic 2026 esa dirección ya no muestra esos planes: responde 301 hacia Canva. No se copia aquí el monto de octubre como precio vigente."
  - "La portada de remove.bg, el mismo 7 dic, también responde 301 hacia el quitafondos de Canva. El enlace del directorio apunta a esa página de destino, sin los parámetros de la campaña."
  - "Canva respondió 403 a un cliente automático. No hay un precio de ese quitafondos en esta lectura. Quien vaya a pagar abre la página ese día y lee el monto ahí."
  - "Puede alterar un borde, una placa o un color. En un usado, un carro que se ve distinto es otro aviso. En un repuesto, un dígito cambiado es otra pieza."
  - "No confirma el kilometraje, no escribe el contrato y no sabe si el carro sigue en el lote. Quitar el fondo no promete que la descarga quede cubierta por un crédito que esta página ya no muestra."
alternatives:
  - tool: photoroom
    when: "si además del fondo necesitas un formato de marca y ya comparaste el código de la pieza con la foto original."
  - tool: pixelcut
    when: "si la foto sale del teléfono y el plan que estás mirando es el de Pixelcut, con la fecha en que leíste sus créditos."
  - tool: canva
    when: "si el fondo ya está bien y solo falta el texto corto y el precio de hoy. El quitafondos al que redirige remove.bg es de Canva, y Canva ya está en el directorio."
beforePaying:
  - "Prueba con tres fotos reales del lote o del mostrador y compara el vehículo o la etiqueta antes y después. Si algo cambia, el plan no lo arregla solo."
  - "No pagues con el plan Personal leído el 26 oct 2026. Esa página de precios ya no está: el 7 dic abre Canva y esta lectura no dejó un monto nuevo."
  - "Si Canva te muestra un precio, anótalo ese día, con la moneda que veas. No lo conviertas desde esta ficha."
  - "Si el negocio es un catálogo grande, compara también Photoroom y Pixelcut, que siguen con su propia página. No uses esta ficha como cotización."
sources:
  - name: la portada de remove.bg, que el 7 dic 2026 redirige
    url: https://www.remove.bg/
  - name: el quitafondos de Canva al que responde esa portada
    url: https://www.canva.com/features/background-remover/
  - name: la antigua página de precios de remove.bg, que redirige a Canva
    url: https://www.remove.bg/pricing
---
