import json
import boto3
import uuid
from decimal import Decimal

# Inicializamos DynamoDB
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('MiAppServerless')

# Clase auxiliar para convertir decimales de DynamoDB a JSON
class DecimalEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Decimal):
            return float(obj)
        return super(DecimalEncoder, self).default(obj)

def lambda_handler(event, context):
    print("Evento recibido:", event)
    
    # 1. HEADERS CORS
    headers = {
        'Access-Control-Allow-Origin': '*',  # Permite acceso desde cualquier dominio
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS,POST,GET'
    }

    try:
        http_method = event.get('httpMethod')
        
        # --- CASO 1: GUARDAR DATO (POST) ---
        if http_method == 'POST':
            # Parseamos el cuerpo (body) que viene del frontend
            body = json.loads(event.get('body', '{}'))
            
            # Creamos un ID único si no viene uno
            item_id = str(uuid.uuid4())
            item = {
                'id': item_id,
                'mensaje': body.get('mensaje', 'Hola Mundo'),
                'fecha': body.get('fecha', '')
            }
            
            # Guardamos en DynamoDB
            table.put_item(Item=item)
            
            return {
                'statusCode': 200,
                'headers': headers,
                'body': json.dumps({'message': 'Guardado exitoso', 'id': item_id})
            }

        # --- CASO 2: LEER DATOS (GET) ---
        elif http_method == 'GET':
            # Scaneamos la tabla (trae todo)
            response = table.scan()
            items = response.get('Items', [])
            
            return {
                'statusCode': 200,
                'headers': headers,
                'body': json.dumps(items, cls=DecimalEncoder)
            }

        # --- CASO DEFAULT (OPTIONS u otros) ---
        # Necesario para el "preflight" check del navegador
        return {
            'statusCode': 200,
            'headers': headers,
            'body': json.dumps('OK')
        }

    except Exception as e:
        print(e)
        return {
            'statusCode': 500,
            'headers': headers,
            'body': json.dumps(f"Error: {str(e)}")
        }