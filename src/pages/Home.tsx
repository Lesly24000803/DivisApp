import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonButton, 
  IonText,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon} from '@ionic/react';
import { cashOutline, refreshOutline, calculatorOutline, arrowDown } from 'ionicons/icons';
import { useState } from 'react';
import './Home.css';

const Home: React.FC = () => {
  const [quetzales, setQuetzales] = useState<number>(0);
  const [dolares, setDolares] = useState<number>(0);

  const convertir = () => {
    // Tipo de cambio: 1 USD = 8 GTQ
    const resultado = quetzales / 8;
    setDolares(parseFloat(resultado.toFixed(2)));
  };

  const reiniciar = () => {
    setQuetzales(0);
    setDolares(0);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="header-toolbar">
          <IonTitle>
            <IonIcon icon={cashOutline} className="title-icon" />
            DivisApp 24000803
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="ion-padding content-background">
        <div className="contenedor-principal">
          
          {/* Tarjeta Principal */}
          <IonCard className="card-principal">
            <IonCardHeader>
              <IonCardTitle className="card-title">
                <IonIcon icon={calculatorOutline} />
                Conversor de Divisas
              </IonCardTitle>
            </IonCardHeader>
            
            <IonCardContent>
              <p className="descripcion">Convierte Quetzales (GTQ) a Dólares (USD)</p>
              <p className="tipo-cambio"> Tipo de cambio: 1 USD = 8 GTQ</p>

              {/* Campo de entrada */}
              <IonItem className="campo-entrada" lines="none">
                <IonLabel position="stacked" className="label-entrada">
                  Cantidad en Quetzales
                </IonLabel>
                <IonInput 
                  type="number" 
                  value={quetzales}
                  onIonInput={(e: any) => setQuetzales(parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="input-entrada"
                ></IonInput>
              </IonItem>

              {/* Botones */}
              <div className="botones-container">
                <IonButton 
                  expand="block" 
                  onClick={convertir}
                  className="boton-convertir"
                  disabled={!quetzales || quetzales <= 0}
                >
                  <IonIcon icon={cashOutline} slot="start" />
                  Convertir
                </IonButton>

                <IonButton 
                  expand="block" 
                  onClick={reiniciar}
                  className="boton-reiniciar"
                  fill="outline"
                >
                  <IonIcon icon={refreshOutline} slot="start" />
                  Reiniciar
                </IonButton>
              </div>

              {/* Resultado */}
              {dolares > 0 && (
                <div className="resultado-container">
                  <IonCard className="card-resultado">
                    <IonCardContent>
                      <IonText>
                        <h3 className="resultado-titulo"> ¡Conversión Exitosa!</h3>
                        <div className="resultado-valores">
                          <p className="valor-origen">{quetzales} GTQ</p>
                          <IonIcon icon={arrowDown} className="flecha" />
                          <p className="valor-destino">{dolares} USD</p>
                        </div>
                        <p className="resultado-texto">
                          Equivalen a <strong>{dolares} Dólares Americanos</strong>
                        </p>
                      </IonText>
                    </IonCardContent>
                  </IonCard>
                </div>
              )}
            </IonCardContent>
          </IonCard>

          {/* Información adicional */}
          <IonCard className="card-info">
            <IonCardContent>
              <p className="info-text">
                 <strong>Tip:</strong> Ingresa cualquier cantidad en Quetzales y convierte instantáneamente a Dólares
              </p>
            </IonCardContent>
          </IonCard>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;