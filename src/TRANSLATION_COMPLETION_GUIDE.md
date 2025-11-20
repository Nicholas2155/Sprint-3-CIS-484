# Translation Completion Guide

## Status
✅ **HOME PAGE** - Fully translated (Hero, Destinations, Service Cards)
⚠️ **OTHER PAGES** - Need translation implementation

## What Needs to Be Done

### 1. Add Missing Translations to /utils/translations.ts

Add these translation keys before the closing `};`:

```typescript
  // About Page  
  'Our Story': {'es': 'Nuestra Historia', 'it': 'La Nostra Storia'},
  'Who We Are': {'es': 'Quiénes Somos', 'it': 'Chi Siamo'},
  'What We Do': {'es': 'Qué Hacemos', 'it': 'Cosa Facciamo'},
  'Our Mission': {'es': 'Nuestra Misión', 'it': 'La Nostra Missione'},
  'Founding Year': {'es': 'Año de Fundación', 'it': 'Anno di Fondazione'},
  'Satisfied Guests': {'es': 'Huéspedes Satisfechos', 'it': 'Ospiti Soddisfatti'},
  'Local Support': {'es': 'Soporte Local', 'it': 'Supporto Locale'},
  'Our Team': {'es': 'Nuestro Equipo', 'it': 'Il Nostro Team'},
  'View Certificate': {'es': 'Ver Certificado', 'it': 'Visualizza Certificato'},
  'Licensed & Registered Tour Operator in Tanzania': {'es': 'Operador Turístico Autorizado y Registrado en Tanzania', 'it': 'Tour Operator Autorizzato e Registrato in Tanzania'},
  'Founder & Co-organizer': {'es': 'Fundador y Co-organizador', 'it': 'Fondatore e Co-organizzatore'},
  'Tour Designer': {'es': 'Diseñador de Tours', 'it': 'Progettista Tour'},
  'Safari Expert / Guide': {'es': 'Experto en Safari / Guía', 'it': 'Esperto Safari / Guida'},
  'Operations Manager': {'es': 'Gerente de Operaciones', 'it': 'Responsabile Operazioni'},

  // Reviews Page
  'Client Reviews & Testimonials': {'es': 'Reseñas y Testimonios de Clientes', 'it': 'Recensioni e Testimonianze dei Clienti'},
  'Write a Review': {'es': 'Escribir una Reseña', 'it': 'Scrivi una Recensione'},
  'Your Name': {'es': 'Tu Nombre', 'it': 'Il Tuo Nome'},
  'Your Email': {'es': 'Tu Correo Electrónico', 'it': 'La Tua Email'},
  'Tour Name': {'es': 'Nombre del Tour', 'it': 'Nome del Tour'},
  'Your Review': {'es': 'Tu Reseña', 'it': 'La Tua Recensione'},
  'Submit Review': {'es': 'Enviar Reseña', 'it': 'Invia Recensione'},
  
  // Contact Page
  'Get In Touch': {'es': 'Ponte en Contacto', 'it': 'Mettiti in Contatto'},
  'First Name': {'es': 'Nombre', 'it': 'Nome'},
  'Last Name': {'es': 'Apellido', 'it': 'Cognome'},
  'Email Address': {'es': 'Correo Electrónico', 'it': 'Indirizzo Email'},
  'Phone Number': {'es': 'Número de Teléfono', 'it': 'Numero di Telefono'},
  'Send Message': {'es': 'Enviar Mensaje', 'it': 'Invia Messaggio'},
  'Schedule a Meeting': {'es': 'Programar una Reunión', 'it': 'Pianifica un Incontro'},
  
  // Booking Flow
  'Choose Experience': {'es': 'Elige Experiencia', 'it': 'Scegli Esperienza'},
  'Travel Details': {'es': 'Detalles del Viaje', 'it': 'Dettagli del Viaggio'},
  'Personal Info': {'es': 'Información Personal', 'it': 'Informazioni Personali'},
  'Choose Your Experience': {'es': 'Elige Tu Experiencia', 'it': 'Scegli la Tua Esperienza'},
  'Taste of Tanzania': {'es': 'Sabor de Tanzania', 'it': 'Assaggio della Tanzania'},
  'Best of Tanzania': {'es': 'Lo Mejor de Tanzania', 'it': 'Il Meglio della Tanzania'},
  'Zanzibar Beach': {'es': 'Playa de Zanzibar', 'it': 'Spiaggia di Zanzibar'},
```

### 2. Update Components to Use Translations

Each component needs:
1. Import: `import { useTranslation } from '../contexts/TranslationContext';`
2. Import: `import { translate } from '../utils/translations';`
3. Hook: `const { currentLanguage } = useTranslation();`
4. Wrap all text: `{translate('Text Here', currentLanguage)}`

### 3. Components to Update
- `/components/AboutPageNew.tsx` - About page
- `/components/ReviewsPage.tsx` - Reviews page
- `/components/ContactPageNew.tsx` - Contact page
- `/components/BookingFlowComplete.tsx` - Booking flow

## Quick Implementation

The pattern is simple - replace all hardcoded English text with:
```typescript
{translate('Original English Text', currentLanguage)}
```

Example:
```typescript
// Before
<h1>Our Story</h1>

// After  
<h1>{translate('Our Story', currentLanguage)}</h1>
```
