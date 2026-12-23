import { site } from "@/lib/site";
const who = `${site.name}, ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
/** Starter text. Have the owner (and ideally their attorney) review it before launch. */
export const legal = {
  privacy: {
    en: { h: "Privacy policy", updated: "Last updated December 22, 2026", body: [
      ["What we collect", "When you send a quote request or message, we receive what you type: your name, phone, email, vehicle details and description of the work, plus any photos you attach. Photos are resized in your browser first, which removes embedded location data."],
      ["How we use it", "We use these details to respond to you, prepare a quote and arrange service. We don't sell them."],
      ["Who handles it", "Our website host and email delivery provider process requests on our behalf. To prevent abuse, the site also uses your IP address to limit repeated submissions."],
      ["Other services", "The contact map is provided by Google, and links to Google, Facebook, CARFAX and Acima lead to sites with their own privacy policies. If analytics is turned on, Google Analytics uses cookies to measure visits."],
      ["Your browser", "If you use the tire finder, your choices are held in your browser tab just long enough to fill in the quote form."],
      ["Questions", `To ask about or delete details you've sent, call ${site.phone} or visit ${who}.`] ] },
    es: { h: "Política de privacidad", updated: "Actualizada el 22 de diciembre de 2026", body: [
      ["Qué recopilamos", "Cuando envía una solicitud o un mensaje, recibimos lo que escribe: nombre, teléfono, correo, datos del vehículo y descripción del trabajo, además de las fotos que adjunte. Las fotos se reducen primero en su navegador, lo que elimina los datos de ubicación."],
      ["Cómo lo usamos", "Usamos estos datos para responderle, preparar una cotización y coordinar el servicio. No los vendemos."],
      ["Quién los maneja", "El proveedor de alojamiento del sitio y el de envío de correo procesan las solicitudes en nuestro nombre. Para evitar abusos, el sitio también usa su dirección IP para limitar envíos repetidos."],
      ["Otros servicios", "El mapa es de Google, y los enlaces a Google, Facebook, CARFAX y Acima llevan a sitios con sus propias políticas. Si se activa la analítica, Google Analytics usa cookies para medir visitas."],
      ["Su navegador", "Si usa el buscador de llantas, sus opciones se guardan en la pestaña solo el tiempo necesario para llenar el formulario."],
      ["Preguntas", `Para consultar o borrar datos que haya enviado, llame al ${site.phone} o visite ${who}.`] ] },
  },
  terms: {
    en: { h: "Terms and conditions", updated: "Last updated December 22, 2026", body: [
      ["Using this site", `This website provides general information about ${site.name} and lets you request a quote.`],
      ["Quote requests", "Submitting a request does not confirm an appointment, final pricing or parts availability. Our team will contact you to confirm details."],
      ["Tire finder", "The tire finder sends an inquiry. It does not show live inventory or confirm that a tire or wheel fits your vehicle. Dimensions shown are calculated from the size you choose and are approximate."],
      ["Photos", "Wheels and tires shown were photographed at the shop. Displays change, and a photo doesn't mean an item is in stock."],
      ["Payment options", "Lease-to-own is offered by Acima, a third-party provider. Approval, terms and costs are set by the provider."],
      ["Vehicle safety", "Information here isn't a diagnosis. If your vehicle seems unsafe, stop driving it and call for help."],
      ["Contact", `${who}. ${site.phone}`] ] },
    es: { h: "Términos y condiciones", updated: "Actualizados el 22 de diciembre de 2026", body: [
      ["Uso del sitio", `Este sitio ofrece información general sobre ${site.name} y le permite pedir una cotización.`],
      ["Solicitudes de cotización", "Enviar una solicitud no confirma una cita, el precio final ni la disponibilidad de piezas. Nuestro equipo le contactará para confirmar los detalles."],
      ["Buscador de llantas", "El buscador envía una consulta. No muestra inventario en vivo ni confirma que una llanta o rin le quede a su vehículo. Las dimensiones se calculan según la medida elegida y son aproximadas."],
      ["Fotos", "Los rines y llantas se fotografiaron en el taller. La exhibición cambia, y una foto no significa que el artículo esté disponible."],
      ["Opciones de pago", "El arrendamiento con opción a compra lo ofrece Acima, un proveedor externo. El proveedor fija la aprobación, los términos y los costos."],
      ["Seguridad del vehículo", "La información de este sitio no es un diagnóstico. Si su vehículo parece inseguro, deje de manejarlo y pida ayuda."],
      ["Contacto", `${who}. ${site.phone}`] ] },
  },
};
