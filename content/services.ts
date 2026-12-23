import type { L } from "@/lib/i18n";

export type Service = {
  slug: string;
  /** Set when the service has its own dedicated page. */
  path: string;
  icon: "tire" | "alignment" | "brakes" | "lift" | "oil" | "engine" | "ac" | "battery" | "transmission" | "exhaust";
  /** Short label painted above the bay door. */
  bay: L;
  name: L;
  title: L;
  short: L;
  body: L;
  image: string;
  alt: L;
  items: L[];
  signs: L[];
  faq: { q: L; a: L }[];
};
const l = (en: string, es: string): L => ({ en, es });

export const services: Service[] = [
  {
    slug: "tires-wheels", path: "/tires-wheels", icon: "tire",
    bay: l("Tires", "Llantas"), name: l("Tires and wheels", "Llantas y rines"),
    title: l("Tires & Custom Wheels in Reno, NV", "Llantas y rines en Reno, NV"),
    short: l("New tires, repairs, mounting, balancing and custom wheels.", "Llantas nuevas, reparación, montaje, balanceo y rines."),
    body: l("Find tire and wheel solutions for your daily driver, truck, SUV or performance vehicle.", "Encuentre llantas y rines para su auto de diario, camioneta, SUV o vehículo deportivo."),
    image: "/images/tire-stacks.jpg", alt: l("Tires stacked against the red shop wall on Kietzke Lane", "Llantas apiladas junto a la pared roja del taller en Kietzke Lane"),
    items: [l("New tire sales", "Venta de llantas nuevas"), l("Tire mounting", "Montaje de llantas"), l("Tire balancing", "Balanceo de llantas"), l("Tire repair", "Reparación de llantas"), l("Tire replacement", "Cambio de llantas"), l("Custom wheels and rims", "Rines personalizados")],
    signs: [l("Tread is worn down to the wear bars", "El dibujo está gastado hasta los indicadores"), l("A tire keeps losing air", "Una llanta pierde aire seguido"), l("Cracks or a bulge in the sidewall", "Grietas o un bulto en el costado"), l("The steering wheel shakes at highway speed", "El volante vibra en la autopista")],
    faq: [
      { q: l("What do I need for a tire quote?", "¿Qué necesito para cotizar llantas?"), a: l("Your vehicle's year, make and model, or the size printed on the tire's sidewall, such as 225/45 R18. The driver's door placard lists the original size too.", "El año, marca y modelo de su vehículo, o la medida impresa en el costado de la llanta, por ejemplo 225/45 R18. La etiqueta de la puerta del conductor también indica la medida original.") },
      { q: l("Can every flat be repaired?", "¿Se puede reparar toda llanta ponchada?"), a: l("No. It depends on where the damage is and how large it is. Damage to the sidewall generally means replacement. The shop can look at yours and tell you.", "No. Depende de dónde está el daño y de su tamaño. Un daño en el costado generalmente requiere cambiarla. El taller puede revisarla y decirle.") },
    ],
  },
  {
    slug: "wheel-alignment", path: "/services/wheel-alignment", icon: "alignment",
    bay: l("Alignment", "Alineación"), name: l("Wheel alignment", "Alineación"),
    title: l("Wheel Alignment in Reno, NV", "Alineación de llantas en Reno, NV"),
    short: l("Straight tracking and even tire wear.", "Dirección recta y desgaste parejo."),
    body: l("Help improve vehicle handling and reduce unnecessary tire wear with professional wheel alignment services.", "Mejore el manejo de su vehículo y reduzca el desgaste innecesario de las llantas con una alineación profesional."),
    image: "/images/bay-service.jpg", alt: l("A vehicle raised on the red lift in the Service bay", "Un vehículo elevado en el taller de Service"),
    items: [l("Wheel alignment services", "Servicio de alineación"), l("Alignment inspections", "Inspección de alineación"), l("Uneven tire wear troubleshooting", "Diagnóstico de desgaste disparejo"), l("Steering alignment concerns", "Problemas de alineación de la dirección")],
    signs: [l("The vehicle pulls to one side", "El vehículo se va hacia un lado"), l("The steering wheel sits off-center on a straight road", "El volante queda chueco en camino recto"), l("One edge of a tire wears faster than the other", "Un borde de la llanta se gasta más rápido"), l("You hit a deep pothole or a curb", "Golpeó un bache profundo o una banqueta")],
    faq: [
      { q: l("Should I get an alignment with new tires?", "¿Debo alinear al poner llantas nuevas?"), a: l("It's a good time to have it checked, because a vehicle that is out of alignment can wear new tires unevenly.", "Es buen momento para revisarla, porque un vehículo desalineado puede gastar las llantas nuevas de forma dispareja.") },
      { q: l("Is alignment the same as balancing?", "¿Alinear es lo mismo que balancear?"), a: l("No. Alignment sets the angles of the wheels. Balancing evens out the weight of each tire and wheel so it spins without shaking.", "No. La alineación ajusta los ángulos de las ruedas. El balanceo reparte el peso de cada llanta y rin para que gire sin vibrar.") },
    ],
  },
  {
    slug: "brakes", path: "/services/brakes", icon: "brakes",
    bay: l("Brakes", "Frenos"), name: l("Brake services", "Frenos"),
    title: l("Brake Repair in Reno, NV", "Reparación de frenos en Reno, NV"),
    short: l("Inspections, pads, rotors and system repairs.", "Inspección, balatas, discos y reparaciones."),
    body: l("Keep your vehicle's braking system performing reliably with professional inspection and repair services.", "Mantenga el sistema de frenos de su vehículo en buen estado con inspección y reparación profesional."),
    image: "/images/bay-brakes.jpg", alt: l("The open Brakes bay at Auto Tires and Service", "El taller de frenos abierto en Auto Tires and Service"),
    items: [l("Brake inspections", "Inspección de frenos"), l("Brake pad services", "Servicio de balatas"), l("Brake rotor services", "Servicio de discos"), l("Brake system repairs", "Reparación del sistema de frenos")],
    signs: [l("Squealing or grinding when you brake", "Rechinido o ruido metálico al frenar"), l("The pedal feels soft or sinks", "El pedal se siente suave o se hunde"), l("The vehicle shakes while stopping", "El vehículo vibra al frenar"), l("The brake warning light is on", "La luz de advertencia de frenos está encendida")],
    faq: [
      { q: l("Is it safe to drive with grinding brakes?", "¿Es seguro manejar si los frenos rechinan metal con metal?"), a: l("Don't count on it. Grinding can mean the pad is worn through. If the pedal sinks or stopping takes longer than usual, don't drive it. Call the shop first.", "No se confíe. Ese ruido puede indicar que la balata se acabó. Si el pedal se hunde o tarda más en frenar, no lo maneje. Llame primero al taller.") },
      { q: l("Do rotors always need replacing with pads?", "¿Siempre se cambian los discos con las balatas?"), a: l("Not always. It depends on the rotor's thickness and condition, which an inspection will show.", "No siempre. Depende del grosor y estado del disco, lo cual se ve en la inspección.") },
    ],
  },
  {
    slug: "lift-kits-suspension", path: "/lift-kits", icon: "lift",
    bay: l("Lifts", "Lift kits"), name: l("Lift kits and suspension", "Lift kits y suspensión"),
    title: l("Lift Kits & Suspension Repair in Reno, NV", "Lift kits y suspensión en Reno, NV"),
    short: l("Lift kits, shocks, steering and suspension repair.", "Lift kits, amortiguadores, dirección y suspensión."),
    body: l("Upgrade your vehicle's stance, appearance and driving experience with suspension and lift kit solutions.", "Mejore la altura, la apariencia y el manejo de su vehículo con lift kits y trabajo de suspensión."),
    image: "/images/rack-offroad.jpg", alt: l("Off-road style wheels on display in the showroom window", "Rines estilo off-road en exhibición"),
    items: [l("Lift kit inquiries", "Consultas sobre lift kits"), l("Suspension repairs", "Reparación de suspensión"), l("Steering repairs", "Reparación de dirección"), l("Shocks", "Amortiguadores"), l("Custom truck upgrades", "Mejoras para camionetas"), l("Ride-height modification inquiries", "Consultas sobre altura del vehículo")],
    signs: [l("You want room for larger tires", "Quiere espacio para llantas más grandes"), l("The ride is bouncy or leans in turns", "El vehículo rebota o se inclina en las curvas"), l("Clunks over bumps", "Golpeteos al pasar topes"), l("Loose or wandering steering", "Dirección floja o inestable")],
    faq: [
      { q: l("Which lift kit fits my truck?", "¿Qué lift kit le queda a mi camioneta?"), a: l("That depends on the exact vehicle, the tires you want and how you use it. Send the details and the shop will go over the options with you.", "Depende del vehículo exacto, las llantas que quiere y el uso que le da. Envíe los datos y el taller revisará las opciones con usted.") },
      { q: l("Will a lift change how it drives?", "¿Un lift cambia el manejo?"), a: l("Yes. Raising a vehicle affects handling, braking and alignment, so ask what other work your setup would need.", "Sí. Subir un vehículo afecta el manejo, el frenado y la alineación, así que pregunte qué otro trabajo necesitaría.") },
    ],
  },
  {
    slug: "oil-change-maintenance", path: "/services/oil-change-maintenance", icon: "oil",
    bay: l("Tune-ups", "Afinación"), name: l("Oil changes and maintenance", "Cambio de aceite y mantenimiento"),
    title: l("Oil Change & Maintenance in Reno, NV", "Cambio de aceite en Reno, NV"),
    short: l("Oil, filters, tune-ups and routine care.", "Aceite, filtros, afinación y mantenimiento."),
    body: l("Stay ahead of wear with oil changes, fresh filters, tune-ups and the routine maintenance your vehicle's schedule calls for.", "Adelántese al desgaste con cambios de aceite, filtros nuevos, afinación y el mantenimiento que indica el fabricante."),
    image: "/images/bay-doors.jpg", alt: l("The Tune-Ups and Balancing bays seen from the lot", "Los talleres de afinación y balanceo vistos desde el estacionamiento"),
    items: [l("Oil changes", "Cambio de aceite"), l("Engine air filter replacement", "Cambio de filtro de aire del motor"), l("Cabin air filter replacement", "Cambio de filtro de cabina"), l("Routine vehicle maintenance", "Mantenimiento de rutina"), l("Tune-ups", "Afinación")],
    signs: [l("You've reached the mileage on your last oil sticker", "Llegó al kilometraje de su último cambio"), l("The oil light or maintenance reminder is on", "Se encendió la luz de aceite o de mantenimiento"), l("Weak airflow or a musty smell from the vents", "Poco aire o mal olor en las ventilas"), l("Rough idle or worse gas mileage", "Marcha irregular o mayor consumo")],
    faq: [
      { q: l("How often should I change my oil?", "¿Cada cuánto cambio el aceite?"), a: l("Follow the interval in your owner's manual. It varies with the vehicle, the oil type and how you drive.", "Siga el intervalo del manual del propietario. Varía según el vehículo, el tipo de aceite y su forma de manejar.") },
      { q: l("The red oil pressure light came on. Now what?", "Se encendió la luz roja de presión de aceite. ¿Qué hago?"), a: l("Pull over safely and turn the engine off. Driving with low oil pressure can ruin an engine. Then call the shop.", "Oríllese en un lugar seguro y apague el motor. Manejar con baja presión de aceite puede dañarlo. Después llame al taller.") },
    ],
  },
  {
    slug: "engine-diagnostics", path: "/services/engine-diagnostics", icon: "engine",
    bay: l("Diagnostics", "Diagnóstico"), name: l("Engine diagnostics", "Diagnóstico de motor"),
    title: l("Check Engine Light Diagnostics in Reno, NV", "Diagnóstico de check engine en Reno, NV"),
    short: l("Check engine lights and mechanical repairs.", "Luz de check engine y reparaciones mecánicas."),
    body: l("Find out what's behind a warning light or a change in how your vehicle runs, and what your options are before any repair begins.", "Averigüe qué causa una luz de advertencia o un cambio en su vehículo, y cuáles son sus opciones antes de reparar."),
    image: "/images/lift-closeup.jpg", alt: l("Vehicle on the lift with tires stacked behind it", "Vehículo en el elevador con llantas al fondo"),
    items: [l("Check engine light diagnostics", "Diagnóstico de luz check engine"), l("Engine troubleshooting", "Diagnóstico de fallas de motor"), l("General mechanical repairs", "Reparaciones mecánicas en general"), l("Vehicle performance concerns", "Problemas de rendimiento")],
    signs: [l("The check engine light is on or flashing", "La luz check engine está encendida o parpadea"), l("Hesitation, stalling or loss of power", "Tironeo, se apaga o pierde potencia"), l("New noises from the engine", "Ruidos nuevos en el motor"), l("The engine is hard to start", "Le cuesta arrancar")],
    faq: [
      { q: l("What if the light is flashing?", "¿Y si la luz parpadea?"), a: l("A flashing check engine light usually signals a misfire that can cause further damage. Ease off, avoid driving it and call the shop.", "Una luz que parpadea suele indicar una falla de encendido que puede causar más daño. Baje la velocidad, evite manejarlo y llame al taller.") },
      { q: l("Does a code tell you the exact repair?", "¿El código indica la reparación exacta?"), a: l("No. A code points to a system. It takes further checks to find the actual cause.", "No. El código señala un sistema. Hacen falta más pruebas para encontrar la causa.") },
    ],
  },
  {
    slug: "air-conditioning", path: "/services/air-conditioning", icon: "ac",
    bay: l("AC", "A/C"), name: l("Air conditioning", "Aire acondicionado"),
    title: l("Auto AC Repair & Recharge in Reno, NV", "Aire acondicionado automotriz en Reno, NV"),
    short: l("AC diagnostics, recharge and repair.", "Diagnóstico, recarga y reparación de A/C."),
    body: l("Get the cold air back with AC system diagnostics, recharge service and repairs.", "Recupere el aire frío con diagnóstico, recarga y reparación del sistema de aire acondicionado."),
    image: "/images/storefront.jpg", alt: l("Shop window listing services including AC, brakes and alignment", "Ventana del taller con la lista de servicios, incluido A/C"),
    items: [l("AC system diagnostics", "Diagnóstico del sistema de A/C"), l("AC recharge", "Recarga de A/C"), l("Air conditioning repairs", "Reparación de aire acondicionado")],
    signs: [l("The vents blow warm air", "Sale aire caliente de las ventilas"), l("Cold only while driving, warm at idle", "Enfría en marcha pero no detenido"), l("Clicking or squealing when the AC turns on", "Ruidos al encender el A/C"), l("Damp carpet or a musty smell", "Alfombra húmeda u olor a humedad")],
    faq: [
      { q: l("Will a recharge fix my AC?", "¿Una recarga arregla mi A/C?"), a: l("Only if low refrigerant is the issue. Refrigerant doesn't get used up, so a low system usually has a leak worth finding first.", "Solo si le falta refrigerante. El refrigerante no se gasta, así que un nivel bajo suele indicar una fuga que conviene encontrar primero.") },
    ],
  },
  {
    slug: "battery-electrical", path: "/services/battery-electrical", icon: "battery",
    bay: l("Electrical", "Eléctrico"), name: l("Battery and electrical", "Batería y sistema eléctrico"),
    title: l("Car Battery & Electrical Repair in Reno, NV", "Batería y sistema eléctrico en Reno, NV"),
    short: l("Batteries and electrical troubleshooting.", "Baterías y diagnóstico eléctrico."),
    body: l("From a slow start on a cold Reno morning to a fault you can't pin down, get the battery and electrical system checked.", "Desde un arranque lento en una mañana fría de Reno hasta una falla difícil de encontrar, revise la batería y el sistema eléctrico."),
    image: "/images/shop-corner.jpg", alt: l("The red Auto Tires and Service building on Kietzke Lane", "El edificio rojo de Auto Tires and Service en Kietzke Lane"),
    items: [l("Battery services", "Servicio de baterías"), l("Electrical troubleshooting", "Diagnóstico eléctrico"), l("Vehicle electrical repairs", "Reparaciones eléctricas")],
    signs: [l("Slow cranking or clicking at start", "Arranque lento o solo hace clic"), l("Dim or flickering lights", "Luces débiles o que parpadean"), l("The battery light is on", "La luz de batería está encendida"), l("Windows, locks or accessories act up", "Fallan ventanas, seguros o accesorios")],
    faq: [
      { q: l("Is it the battery or the alternator?", "¿Es la batería o el alternador?"), a: l("The symptoms overlap. Testing both is the way to know before you pay for a part.", "Los síntomas se parecen. Probar ambos es la forma de saberlo antes de pagar una pieza.") },
    ],
  },
  {
    slug: "transmission", path: "/services/transmission", icon: "transmission",
    bay: l("Transmission", "Transmisión"), name: l("Transmission services", "Transmisión"),
    title: l("Transmission Service in Reno, NV", "Servicio de transmisión en Reno, NV"),
    short: l("Maintenance and troubleshooting.", "Mantenimiento y diagnóstico."),
    body: l("Keep shifts smooth with transmission maintenance, and get slipping or hard shifting looked at early.", "Conserve cambios suaves con mantenimiento de transmisión, y revise a tiempo si patina o cambia con golpes."),
    image: "/images/lift-rear.jpg", alt: l("Rear view of a vehicle raised in the Service bay", "Vista trasera de un vehículo elevado en el taller"),
    items: [l("Transmission maintenance", "Mantenimiento de transmisión"), l("Transmission service inquiries", "Consultas de servicio de transmisión"), l("Transmission troubleshooting", "Diagnóstico de transmisión")],
    signs: [l("Shifts are delayed, harsh or slipping", "Los cambios tardan, golpean o patinan"), l("Red or brown fluid under the vehicle", "Líquido rojo o café debajo del vehículo"), l("A burning smell after driving", "Olor a quemado después de manejar"), l("Whining or humming in gear", "Zumbido al estar en velocidad")],
    faq: [
      { q: l("When is transmission service due?", "¿Cuándo toca el servicio de transmisión?"), a: l("Your owner's manual gives the interval, and towing or heavy use can shorten it. Bring your mileage and the shop can advise.", "El manual indica el intervalo, y remolcar o el uso pesado pueden acortarlo. Traiga su kilometraje y el taller le orienta.") },
    ],
  },
  {
    slug: "exhaust", path: "/services/exhaust", icon: "exhaust",
    bay: l("Exhaust", "Escape"), name: l("Exhaust services", "Escape"),
    title: l("Exhaust Repair in Reno, NV", "Reparación de escape en Reno, NV"),
    short: l("Exhaust inspections and repairs.", "Inspección y reparación de escape."),
    body: l("Track down a loud, leaking or rattling exhaust with an inspection and repair.", "Encuentre la causa de un escape ruidoso, con fuga o suelto, con inspección y reparación."),
    image: "/images/bays.jpg", alt: l("Four service bays along the red shop building", "Cuatro talleres en el edificio rojo"),
    items: [l("Exhaust inspections", "Inspección de escape"), l("Exhaust system repairs", "Reparación del sistema de escape")],
    signs: [l("The vehicle suddenly gets louder", "El vehículo hace más ruido de repente"), l("Rattling underneath", "Traqueteo por debajo"), l("Exhaust smell near or inside the cabin", "Olor a escape cerca o dentro de la cabina"), l("Something hanging low under the vehicle", "Algo cuelga debajo del vehículo")],
    faq: [
      { q: l("I smell exhaust inside. Is that serious?", "Huele a escape adentro. ¿Es grave?"), a: l("Yes. Exhaust contains carbon monoxide, which you can't smell on its own. Stop driving the vehicle, get into fresh air and have it checked before using it again. If you feel dizzy, sick or have a headache, call 911.", "Sí. El escape contiene monóxido de carbono, que por sí solo no huele. Deje de manejarlo, salga al aire libre y haga que lo revisen antes de volver a usarlo. Si siente mareo, náusea o dolor de cabeza, llame al 911.") },
    ],
  },
];
export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
