<?php
/**
 * Integração com Firebase (via REST API)
 */

class FirebaseService {
    private $projectId;
    private $apiKey;
    private $baseUrl = 'https://firestore.googleapis.com/v1';

    public function __construct() {
        $this->projectId = FIREBASE_PROJECT_ID;
        $this->apiKey = FIREBASE_API_KEY;
    }

    /**
     * Buscar documento do Firestore
     */
    public function getDocument($collection, $document) {
        $dbId = $this->getDatabaseId();
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}/{$document}";
        
        $response = $this->makeRequest('GET', $url);
        
        if (!isset($response['fields'])) {
            return null;
        }

        return $this->parseDocument($response);
    }

    /**
     * Buscar todos os documentos de uma coleção
     */
    public function getCollection($collection) {
        $dbId = $this->getDatabaseId();
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}";
        
        $response = $this->makeRequest('GET', $url);
        
        if ($response === null || isset($response['error'])) {
            // Fallback para mock data em desenvolvimento
            if (DEBUG && class_exists('MockDataService')) {
                return MockDataService::getCollection($collection);
            }
            return [];
        }

        if (!isset($response['documents'])) {
            return [];
        }

        return array_map(function($doc) {
            return $this->parseDocument($doc);
        }, $response['documents']);
    }

    /**
     * Obter ID do database
     */
    private function getDatabaseId() {
        // Usar environment variable ou default
        $dbId = getenv('FIREBASE_DATABASE_ID');
        return $dbId ?: '(default)';
    }

    /**
     * Gerar ID automático tipo Firestore
     */
    private function generateAutoId() {
        $chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        $id = '';
        for ($i = 0; $i < 20; $i++) {
            $id .= $chars[rand(0, strlen($chars) - 1)];
        }
        return $id;
    }

    /**
     * Criar documento com ID específico (para primeira inserção em coleção nova)
     */
    public function createDocumentWithId($collection, $documentId, $data) {
        $dbId = $this->getDatabaseId();
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}/{$documentId}";
        
        $document = [
            'fields' => $this->encodeFields($data),
        ];

        $response = $this->makeRequest('PATCH', $url, $document);
        
        return $this->parseDocument($response);
    }

    /**
     * Criar documento
     */
    public function createDocument($collection, $data) {
        // Gerar ID automático
        $autoId = $this->generateAutoId();
        $dbId = $this->getDatabaseId();
        
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}/{$autoId}";
        
        $document = [
            'fields' => $this->encodeFields($data),
        ];

        $response = $this->makeRequest('PATCH', $url, $document);
        
        if ($response === null || isset($response['error'])) {
            // Fallback para mock data em desenvolvimento
            if (DEBUG && class_exists('MockDataService')) {
                return MockDataService::createDocument($collection, $data);
            }
            return null;
        }
        
        return $this->parseDocument($response);
    }

    /**
     * Atualizar documento
     */
    public function updateDocument($collection, $document, $data) {
        $dbId = $this->getDatabaseId();
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}/{$document}";
        
        $doc = [
            'fields' => $this->encodeFields($data),
        ];

        $response = $this->makeRequest('PATCH', $url, $doc);
        
        if ($response === null || isset($response['error'])) {
            // Fallback para mock data em desenvolvimento
            if (DEBUG && class_exists('MockDataService')) {
                return MockDataService::updateDocument($collection, $document, $data);
            }
            return null;
        }
        
        return $this->parseDocument($response);
    }

    /**
     * Deletar documento
     */
    public function deleteDocument($collection, $document) {
        $dbId = $this->getDatabaseId();
        $url = "{$this->baseUrl}/projects/{$this->projectId}/databases/{$dbId}/documents/{$collection}/{$document}";
        
        $response = $this->makeRequest('DELETE', $url);
        
        if ($response === null || isset($response['error'])) {
            // Fallback para mock data em desenvolvimento
            if (DEBUG && class_exists('MockDataService')) {
                return MockDataService::deleteDocument($collection, $document);
            }
            return false;
        }
        
        return true;
    }

    /**
     * Query (filtrar documentos)
     */
    public function query($collection, $filters = []) {
        // Nota: Para queries complexas, usar Google Cloud Firestore REST API
        // Por simplicidade, aqui apenas listamos e filtramos em memória
        
        $docs = $this->getCollection($collection);
        
        foreach ($filters as $field => $value) {
            $docs = array_filter($docs, function($doc) use ($field, $value) {
                return $doc[$field] ?? null === $value;
            });
        }

        return array_values($docs);
    }

    /**
     * Fazer requisição HTTP
     */
    private function makeRequest($method, $url, $data = null) {
        $url = $url . '?key=' . $this->apiKey;
        
        $context_options = [
            'http' => [
                'method' => $method,
                'header' => "Content-Type: application/json\r\n",
                'timeout' => 10,
            ],
        ];

        if ($data) {
            $context_options['http']['content'] = json_encode($data);
        }

        $context = stream_context_create($context_options);
        
        try {
            $response = file_get_contents($url, false, $context);
            
            // Obter código HTTP dos headers
            $httpCode = 200;
            if (isset($http_response_header)) {
                $status_line = $http_response_header[0];
                preg_match('{HTTP/? [0-9.]+? ([0-9]+?)(?:\s|$)}', $status_line, $m);
                $httpCode = intval($m[1] ?? 200);
            }

            if ($httpCode >= 400) {
                if (DEBUG) {
                    return ['error' => $response, 'httpCode' => $httpCode];
                }
                return null;
            }

            return json_decode($response, true);
        } catch (Exception $e) {
            if (DEBUG) {
                return ['error' => $e->getMessage(), 'exception' => true];
            }
            return null;
        }
    }

    /**
     * Parsear documento do Firestore
     */
    private function parseDocument($doc) {
        if (!isset($doc['fields'])) {
            return null;
        }

        return [
            'id' => basename($doc['name']),
            ...$this->decodeFields($doc['fields']),
        ];
    }

    /**
     * Encodar dados para Firestore
     */
    private function encodeFields($data) {
        $fields = [];

        foreach ($data as $key => $value) {
            if (is_string($value)) {
                $fields[$key] = ['stringValue' => $value];
            } elseif (is_int($value)) {
                $fields[$key] = ['integerValue' => (string) $value];
            } elseif (is_float($value)) {
                $fields[$key] = ['doubleValue' => $value];
            } elseif (is_bool($value)) {
                $fields[$key] = ['booleanValue' => $value];
            } elseif ($value instanceof DateTime) {
                $fields[$key] = ['timestampValue' => $value->format(DateTime::ATOM)];
            } elseif (is_array($value)) {
                $fields[$key] = ['mapValue' => ['fields' => $this->encodeFields($value)]];
            }
        }

        return $fields;
    }

    /**
     * Decodificar dados do Firestore
     */
    private function decodeFields($fields) {
        $data = [];

        foreach ($fields as $key => $field) {
            if (isset($field['stringValue'])) {
                $data[$key] = $field['stringValue'];
            } elseif (isset($field['integerValue'])) {
                $data[$key] = (int) $field['integerValue'];
            } elseif (isset($field['doubleValue'])) {
                $data[$key] = $field['doubleValue'];
            } elseif (isset($field['booleanValue'])) {
                $data[$key] = $field['booleanValue'];
            } elseif (isset($field['timestampValue'])) {
                $data[$key] = $field['timestampValue'];
            } elseif (isset($field['mapValue'])) {
                $data[$key] = $this->decodeFields($field['mapValue']['fields']);
            } elseif (isset($field['arrayValue'])) {
                $data[$key] = array_map(function($v) {
                    return $this->decodeFields(['value' => $v])['value'];
                }, $field['arrayValue']['values']);
            }
        }

        return $data;
    }
}

// Instância global
$firebase = new FirebaseService();
