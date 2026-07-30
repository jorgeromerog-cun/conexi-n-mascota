import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Pet, VaccinationRecord } from '../types';

export async function generateVaccinationCardPDF(
  petOrElementId: Pet | string,
  recordsOrPetName?: VaccinationRecord[] | string
): Promise<void> {
  try {
    let pet: Pet;
    let records: VaccinationRecord[] = [];

    if (typeof petOrElementId === 'object' && petOrElementId !== null) {
      pet = petOrElementId as Pet;
      records = (Array.isArray(recordsOrPetName) ? recordsOrPetName : []) as VaccinationRecord[];
    } else {
      // Fallback if called with old signature: generateVaccinationCardPDF(elementId, petName)
      const elementId = petOrElementId as string;
      const petName = (recordsOrPetName as string) || 'Mascota';
      
      const el = document.getElementById(elementId);
      if (el) {
        await renderElementToPDF(el, petName);
        return;
      }
      
      // Dummy pet structure if object wasn't passed
      pet = {
        id: '1',
        name: petName,
        species: 'dog',
        breed: 'Sin especificar',
        gender: 'N/A',
        birthDate: 'N/A',
        weight: 0,
        microchipId: 'N/A',
        photoUrl: '',
        ownerName: 'No registrado',
        ownerPhone: 'No registrado',
        ownerEmail: 'No registrado',
        status: 'Activo'
      };
    }

    // Sort vaccines by date descending
    const sortedRecords = [...records].sort(
      (a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime()
    );

    const upcomingVaccine = sortedRecords
      .filter((v) => v.nextDueDate)
      .sort((a, b) => new Date(a.nextDueDate!).getTime() - new Date(b.nextDueDate!).getTime())[0];

    const now = new Date();
    const issueDateStr = `${now.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })} ${now.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })}`;

    // Build standalone printable HTML element with standard inline CSS (no Tailwind oklch issues)
    const printableContainer = document.createElement('div');
    printableContainer.style.position = 'absolute';
    printableContainer.style.left = '-9999px';
    printableContainer.style.top = '0';
    printableContainer.style.width = '800px';
    printableContainer.style.backgroundColor = '#ffffff';
    printableContainer.style.color = '#1e293b';
    printableContainer.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
    printableContainer.style.padding = '28px';
    printableContainer.style.boxSizing = 'border-box';
    printableContainer.style.lineHeight = '1.4';

    printableContainer.innerHTML = `
      <!-- Header Banner -->
      <div style="background-color: #006492; color: #ffffff; padding: 20px 24px; border-radius: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="margin: 0; font-size: 22px; font-weight: 800; tracking: -0.5px; color: #ffffff;">CONEXIÓN MASCOTA</h1>
          <p style="margin: 4px 0 0 0; font-size: 11px; color: #e0f2fe; font-weight: 600; letter-spacing: 0.5px;">CARNET DE VACUNACIÓN VETERINARIA</p>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 10px; color: #bae6fd; font-weight: 500;">
            Emisión: ${issueDateStr}
          </div>
        </div>
      </div>

      <!-- Pet & Owner Bento Grid -->
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 20px;">
        <table style="width: 100%; border-collapse: collapse; vertical-align: top;">
          <tr>
            <!-- Pet Details Column -->
            <td style="width: 62%; vertical-align: top; padding-right: 16px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  ${
                    pet.photoUrl
                      ? `<td style="width: 75px; vertical-align: top; padding-right: 14px;">
                          <img src="${pet.photoUrl}" style="width: 70px; height: 70px; border-radius: 10px; object-fit: cover; border: 2px solid #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.1);" crossOrigin="anonymous" />
                        </td>`
                      : `<td style="width: 75px; vertical-align: top; padding-right: 14px;">
                          <div style="width: 70px; height: 70px; border-radius: 10px; background-color: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 24px;">🐾</div>
                        </td>`
                  }
                  <td style="vertical-align: top;">
                    <h2 style="margin: 0 0 8px 0; font-size: 22px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;">${pet.name}</h2>
                    <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold; width: 35%;">Raza:</td>
                        <td style="padding: 2px 0; color: #0f172a; font-weight: 700;">${pet.breed || 'Sin especificar'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold;">Sexo:</td>
                        <td style="padding: 2px 0; color: #0f172a; font-weight: 700;">${pet.gender || 'N/A'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold;">Peso:</td>
                        <td style="padding: 2px 0; color: #0f172a; font-weight: 700;">${pet.weight ? `${pet.weight} kg` : 'N/A'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold;">Microchip / ID:</td>
                        <td style="padding: 2px 0; color: #0f172a; font-weight: 700; font-family: monospace;">${pet.microchipId || 'N/A'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold;">F. Nacimiento:</td>
                        <td style="padding: 2px 0; color: #0f172a; font-weight: 700;">${pet.birthDate || 'N/A'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 2px 8px 2px 0; color: #64748b; font-weight: bold;">Estado:</td>
                        <td style="padding: 2px 0; color: #166534; font-weight: 800;">${pet.status || 'Activo'}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>

            <!-- Divider Line -->
            <td style="width: 1px; background-color: #cbd5e1; padding: 0;"></td>

            <!-- Owner Details Column -->
            <td style="width: 38%; vertical-align: top; padding-left: 16px;">
              <div style="font-size: 10px; font-weight: 800; color: #006492; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
                👤 DATOS DEL PROPIETARIO
              </div>
              <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; font-size: 11px;">
                <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">
                  ${pet.ownerName || 'Propietario no registrado'}
                </div>
                <div style="margin-bottom: 4px; color: #334155;">
                  <span style="color: #64748b; font-weight: 600;">Celular:</span> <strong style="color: #0f172a;">${pet.ownerPhone || 'No registrado'}</strong>
                </div>
                <div style="color: #334155; word-break: break-all;">
                  <span style="color: #64748b; font-weight: 600;">Correo:</span> <strong style="color: #0f172a;">${pet.ownerEmail || 'No registrado'}</strong>
                </div>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Summary Badges -->
      <table style="width: 100%; border-collapse: separate; border-spacing: 10px 0; margin-left: -10px; margin-right: -10px; margin-bottom: 20px;">
        <tr>
          <td style="width: 33.33%; background-color: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px;">
            <div style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase;">VACUNAS APLICADAS</div>
            <div style="font-size: 16px; font-weight: 800; color: #006492; margin-top: 2px;">${sortedRecords.length} Dosis</div>
          </td>
          <td style="width: 33.33%; background-color: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px;">
            <div style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase;">ÚLTIMA APLICACIÓN</div>
            <div style="font-size: 13px; font-weight: 700; color: #0f172a; margin-top: 2px;">${sortedRecords[0]?.applicationDate || 'Sin registros'}</div>
          </td>
          <td style="width: 33.33%; background-color: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px;">
            <div style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase;">PRÓXIMO REFUERZO</div>
            <div style="font-size: 13px; font-weight: 700; color: #166534; margin-top: 2px;">${upcomingVaccine?.nextDueDate ? upcomingVaccine.nextDueDate : (sortedRecords.length > 0 ? 'Esquema al Día' : 'Sin programar')}</div>
          </td>
        </tr>
      </table>

      <!-- Vaccination Table -->
      <div style="margin-bottom: 20px;">
        <div style="font-size: 12px; font-weight: 800; color: #0f172a; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;">
          <span>HISTORIAL DE VACUNACIÓN</span>
          <span style="font-size: 10px; font-weight: 600; color: #64748b;">${sortedRecords.length} registro(s)</span>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 10px; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden;">
          <thead>
            <tr style="background-color: #006492; color: #ffffff; text-align: left; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">
              <th style="padding: 9px 6px; text-align: center; width: 26px;">#</th>
              <th style="padding: 9px 6px; width: 60px; text-align: center;">Etiqueta</th>
              <th style="padding: 9px; width: 85px;">Fecha Aplicación</th>
              <th style="padding: 9px; width: 140px;">Vacuna / Lote</th>
              <th style="padding: 9px; width: 95px;">Próximo Refuerzo</th>
              <th style="padding: 9px; width: 125px;">Médico Veterinario</th>
              <th style="padding: 9px;">Observación</th>
            </tr>
          </thead>
          <tbody>
            ${
              sortedRecords.length === 0
                ? `<tr>
                    <td colspan="7" style="padding: 24px; text-align: center; color: #64748b; font-style: italic;">
                      No hay registros de vacunas archivados para esta mascota.
                    </td>
                  </tr>`
                : sortedRecords
                    .map(
                      (r, i) => `
              <tr style="background-color: ${i % 2 === 0 ? '#ffffff' : '#f8fafc'}; border-bottom: 1px solid #e2e8f0; color: #334155;">
                <td style="padding: 8px 6px; text-align: center; font-weight: bold; color: #64748b;">${String(sortedRecords.length - i).padStart(2, '0')}</td>
                <td style="padding: 6px; text-align: center;">
                  ${
                    r.labelPhotoUrl
                      ? `<img src="${r.labelPhotoUrl}" style="width: 32px; height: 32px; object-fit: cover; border-radius: 4px; border: 1px solid #cbd5e1;" crossOrigin="anonymous" />`
                      : `<span style="color: #94a3b8; font-size: 9px; font-style: italic;">Sin foto</span>`
                  }
                </td>
                <td style="padding: 8px; font-weight: 700; color: #0f172a;">${r.applicationDate}</td>
                <td style="padding: 8px; font-weight: 800; color: #006492;">${r.vaccineLot}</td>
                <td style="padding: 8px; font-weight: 700; color: #166534;">${r.nextDueDate || 'No prog.'}</td>
                <td style="padding: 8px; font-weight: 600; color: #334155;">${r.doctor || 'Médico Vet.'}</td>
                <td style="padding: 8px; color: #475569; font-size: 9.5px;">${r.notes || '-'}</td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>

      <!-- Footer Verification -->
      <div style="border-top: 1px solid #e2e8f0; padding-top: 12px; margin-top: 24px; display: flex; justify-content: flex-end; align-items: center; font-size: 9px; color: #64748b;">
        <div style="text-align: right; font-style: italic; color: #94a3b8;">
          Carnet Certificado • ${issueDateStr}
        </div>
      </div>
    `;

    document.body.appendChild(printableContainer);

    // Wait for all images inside container to load before rendering canvas
    const images = Array.from(printableContainer.querySelectorAll('img'));
    await Promise.all(
      images.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete) resolve();
            else {
              img.onload = () => resolve();
              img.onerror = () => resolve(); // Resolve on error so PDF still generates
            }
          })
      )
    );

    const canvas = await html2canvas(printableContainer, {
      scale: 2.5, // High crisp quality
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
    });

    // Remove offscreen container
    document.body.removeChild(printableContainer);

    const imgData = canvas.toDataURL('image/jpeg', 0.98);

    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    const cleanPetName = pet.name.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ_-]/g, '_');
    const fileName = `Carnet_Vacunas_${cleanPetName}.pdf`;

    const pdfBlob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 1000);
  } catch (error) {
    console.error('Error al generar el PDF del carnet:', error);
    alert('Ocurrió un inconveniente al generar el PDF. Por favor intenta de nuevo.');
  }
}

async function renderElementToPDF(element: HTMLElement, petName: string): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);

  const cleanPetName = petName.replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ_-]/g, '_');
  const fileName = `Carnet_Vacunas_${cleanPetName}.pdf`;

  const pdfBlob = pdf.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 1000);
}
