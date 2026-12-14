---
checked: 2026-12-14
task: "Krea es un sitio para generar y editar imagen y video con varios modelos. La página de precios, abierta el 14 dic 2026, ofrece un plan gratis y planes de pago en dólares. La FAQ de esa página publica los precios de lista, antes de un descuento, y separa el cobro mensual del anual. Arriba, la página dice que quien es nuevo puede ahorrar hasta un 50 por ciento en el primer plan. Las tarjetas también muestran cifras más bajas al lado de otras más altas. Esta ficha cita la FAQ, no la cifra de la tarjeta cuando no coinciden. Para una pyme la tarea no es generar un carro que no trabajaste. Sirve, si acaso, para probar una imagen a partir de una foto que sí tomaste, y para no publicarla si el resultado cambia el producto. La licencia comercial, según esa FAQ, no está en el plan gratis."
useCase:
  sector: taller
  title: Una imagen de prueba, no el carro del cliente
  steps:
    - "Empieza por el plan de 0 dólares si solo vas a mirar. No subas la placa ni una foto que el cliente no autorizó."
    - "Si el resultado cambia una letra, un color o la pieza, no lo publiques. La foto sin generar sigue siendo la del trabajo."
    - "No pongas el precio en la imagen. El precio vive en tu lista."
    - "Si vas a usar la imagen en un anuncio, lee en la FAQ si ese plan incluye licencia comercial. El gratis, en esa lista, no la incluye."
    - "No trates un video generado como la entrega del taller. El carro listo lo dice quien lo vio."
limits:
  - "La FAQ, leída el 14 dic 2026, lista así los precios antes de descuento. Gratis: 0 dólares, con 100 unidades de cómputo al día. Basic: 9 dólares al mes con cobro mensual, o 5,25 dólares al mes con cobro anual, y 5.000 unidades al mes. Pro: 35 dólares al mes con cobro mensual, o 21 dólares al mes con cobro anual, y 20.000 unidades al mes. Max de 60.000 unidades: 105 dólares al mes con cobro mensual, o 63 con cobro anual. La misma FAQ lista más paquetes de Max y de Business. No los copio todos."
  - "El plan gratis, en la pregunta de qué incluye, nombra Krea 3, Krea Agent, acceso a modelos en tiempo real y un recorte limitado de ampliación, sin tarjeta. La misma respuesta dice que no incluye Krea Bots, todos los modelos de imagen, todos los de video, los de 3D, el entrenamiento LoRA, la licencia comercial ni las generaciones relajadas sin tope. Las tarjetas repiten nombres de funciones que esa lista deja fuera. Me quedo con la FAQ."
  - "Basic, Pro y Max, según la FAQ, asignan las unidades cada mes y no se acumulan al mes siguiente. Business y Enterprise sí pueden pasar unidades no usadas, con periodos que la página deja a una conversación con ventas. Un paquete suelto de 10.000 unidades sale en la página a 19,99 dólares, con un precio lleno de 24,95, y vale 90 días."
  - "La página dice que la usan más de 40 millones de creadores y que un video de Seedance gasta unidades. Esas cuentas son de Krea. No son un alcance de tu publicación ni un costo que yo haya medido en un taller."
  - "No confirma que un modelo escriba bien un teléfono de rotulación ni que respete la marca de un repuesto. Si el resultado cambia un dígito, esa imagen no sale."
alternatives:
  - tool: photoroom
    when: "si el encargo es quitar el fondo de una foto de producto que ya tomaste y comparar el código, con el precio anual leído el día que pagues."
  - tool: gemini
    when: "si Nano Banana 3 ya aparece en la app y no quieres otra cuenta para probar un retoque."
  - tool: ideogram
    when: "si el trabajo es un letrero o un texto dentro de la imagen y ya usas Ideogram para eso."
beforePaying:
  - "Anota el precio de la FAQ, no el de la tarjeta si son distintos. Basic de lista es 9 dólares al mes, o 5,25 con cobro anual, leído el 14 dic 2026."
  - "No cuentes el ahorro de hasta el 50 por ciento del primer plan como el precio de lista. La FAQ dice que sus cifras van antes de ese descuento."
  - "No uses el plan gratis para un anuncio si la FAQ deja la licencia comercial fuera. Léelo otra vez el día que publiques."
  - "No subas la placa de un cliente para generar una variación. Si la imagen no es el carro que trabajaste, no se publica."
sources:
  - name: la portada de Krea
    url: https://www.krea.ai/
  - name: la página de precios de Krea
    url: https://www.krea.ai/pricing
---
