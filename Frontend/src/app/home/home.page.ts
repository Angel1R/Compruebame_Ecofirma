import { Component, inject, ViewChild, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonContent, IonButton, 
  IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonItem, IonInput, 
  IonTextarea, IonIcon, IonTitle, ToastController, IonSpinner, IonModal, IonButtons
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  documentTextOutline, shieldCheckmarkOutline, 
  fingerPrintOutline, briefcaseOutline,
  searchOutline, cogOutline, rocketOutline, shieldCheckmark,
  checkmarkCircleOutline, lockClosedOutline, businessOutline, serverOutline, logoWhatsapp,
  locationOutline, mailOutline, callOutline, arrowForwardOutline, checkmarkOutline
} from 'ionicons/icons';
import { ApiService } from '../services/api';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonButtons, IonModal, 
    IonSpinner, ReactiveFormsModule, IonTitle, IonHeader, 
    IonToolbar, IonContent, IonButton, IonGrid, IonRow, 
    IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonItem, IonInput, IonTextarea, IonIcon
  ],
})
export class HomePage implements OnInit { 
  contactoForm: FormGroup;
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private apiService = inject(ApiService);
  private toastController = inject(ToastController);
  
  enviando = false;
  @ViewChild(IonContent, { static: false }) content!: IonContent;

  // Variable única para manejar el Modal (Servicios o Proyectos)
  itemSeleccionado: any = null;

  servicios = [
    { 
      icon: 'document-text-outline', 
      title: 'Firma Digital NOM-151', 
      desc: 'Conservación de mensajes de datos con validez jurídica y sellos de tiempo.',
      modalidad: 'Paquetes por volumen de documentos o suscripción empresarial API.'
    },
    { 
      icon: 'shield-checkmark-outline', 
      title: 'Soluciones CFDI 4.0', 
      desc: 'Servicios de timbrado masivo, facturación electrónica y conectores web.',
      modalidad: 'Planes transaccionales recurrentes e integración directa a ERP.'
    },
    { 
      icon: 'fingerprint-outline', 
      title: 'Validación Biométrica', 
      desc: 'Verificación de identidad facial y documental para onboarding digital.',
      modalidad: 'Licenciamiento por validación ejecutada vía SDK o portal web.'
    },
    { 
      icon: 'briefcase-outline', 
      title: 'Consultoría', 
      desc: 'Modernización fiscal, regulatoria, tecnológica y administrativa.',
      modalidad: 'Diagnóstico personalizado y proyectos de implementación a medida.'
    }
  ];

  proyectosDestacados = [
    { titulo: 'Sector Salud', color: 'primary' },
    { titulo: 'Sector Justicia', color: 'success' },
    { titulo: 'Gobierno Digital', color: 'primary' },
  ];

  constructor(private fb: FormBuilder) {
    addIcons({ 
      documentTextOutline, shieldCheckmarkOutline, 
      fingerPrintOutline, briefcaseOutline,
      searchOutline, cogOutline, rocketOutline, shieldCheckmark,
      checkmarkCircleOutline, lockClosedOutline, businessOutline, serverOutline, logoWhatsapp,
      locationOutline, mailOutline, callOutline, arrowForwardOutline, checkmarkOutline // <-- Agregados para mapa y modal
    });
    
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    // Configuración de SEO Técnico
    this.titleService.setTitle('Compruebame Ecofirma | Firma Digital NOM-151 y CFDI 4.0');
    
    this.metaService.addTags([
      { name: 'description', content: 'Soluciones en tecnología regulatoria, firma digital con validez jurídica NOM-151, expedientes digitales y facturación CFDI 4.0.' },
      { name: 'keywords', content: 'firma digital, NOM-151, CFDI 4.0, timbrado, validacion biometrica, comprobame, ecofirma' },
      { property: 'og:title', content: 'Compruebame Ecofirma - Soluciones Digitales' },
      { property: 'og:description', content: 'Transformamos tu organización con firma digital y cumplimiento CFDI.' },
      { property: 'og:type', content: 'website' }
    ]);
  }

  abrirDetalleServicio(servicio: any) {
    this.itemSeleccionado = servicio;
  }

  abrirDetalleProyecto(proyecto: any) {
    this.itemSeleccionado = proyecto;
  }

  abrirLegal(tipo: 'privacidad' | 'terminos' | 'seguridad') {
    const textos = {
      privacidad: {
        legalTitle: 'Aviso de Privacidad',
        legalBody: 'Compruébame Ecofirma protege sus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. La información recabada se emplea únicamente para contacto comercial y cotización de servicios regulatorios.'
      },
      terminos: {
        legalTitle: 'Términos y Condiciones',
        legalBody: 'El uso de este portal informativo y sus formularios de solicitud se rige por las disposiciones mercantiles y fiscales vigentes en los Estados Unidos Mexicanos.'
      },
      seguridad: {
        legalTitle: 'Políticas de Seguridad',
        legalBody: 'Las comunicaciones entre el cliente y nuestros servidores operan mediante cifrado TLS/HTTPS y almacenamiento controlado bajo estándares de integridad y confidencialidad.'
      }
    };
    this.itemSeleccionado = textos[tipo];
  }

  solicitarDesdeModal() {
    const tema = this.itemSeleccionado?.title || this.itemSeleccionado?.titulo;
    this.cerrarModal();
    if (tema) {
      this.contactoForm.patchValue({
        mensaje: `Hola, me gustaría solicitar información y cotización sobre: ${tema}.`
      });
    }
    this.scrollTo('contacto');
  }

  cerrarModal() {
    this.itemSeleccionado = null;
  }

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = element.offsetTop;
      this.content.scrollToPoint(0, yOffset, 600); 
    }
  }

  enviarFormulario(): void {
    if (this.enviando) return;

    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      void this.mostrarMensaje('Por favor, completa todos los campos correctamente.', 'warning');
      return;
    }

    this.enviando = true;

    this.apiService.enviarContacto(this.contactoForm.getRawValue())
      .pipe(finalize(() => { this.enviando = false; }))
      .subscribe({
        next: async () => {
          this.contactoForm.reset();
          
          // NUEVO: Evento de Conversión para Analítica de Marketing
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'generate_lead', {
              event_category: 'Contacto',
              event_label: 'Formulario Web'
            });
          }

          await this.mostrarMensaje('¡Mensaje enviado correctamente!', 'success');
        },
        error: async (err) => {
          console.error('Error al enviar el contacto:', err);
          await this.mostrarMensaje('No se pudo enviar el mensaje. Intenta nuevamente.', 'danger');
        }
      });
  }

  async mostrarMensaje(mensaje: string, color: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      color: color,
      position: 'bottom'
    });
    await toast.present();
  }
}