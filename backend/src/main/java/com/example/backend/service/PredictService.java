package com.example.backend.service;

import com.example.backend.model.Prediction;
import com.example.backend.repository.PredictionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@Service
public class PredictService {

    @Autowired
    private PredictionRepository predictionRepository;

    @Value("${ml.engine.url}")
    private String mlEngineUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public List<Prediction> getPredictions(String symbol) {
        return predictionRepository.findBySymbolOrderByTargetDateAsc(symbol);
    }

    public List<Prediction> generatePrediction(String symbol) {
        try {
            String url = mlEngineUrl + "/predict/" + symbol;
            ResponseEntity<Map> response = restTemplate.postForEntity(url, null, Map.class);
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<Map<String, Object>> data = (List<Map<String, Object>>) response.getBody().get("predictions");
                List<Prediction> predictions = new ArrayList<>();
                for (Map<String, Object> row : data) {
                    Prediction p = new Prediction();
                    p.setSymbol(symbol);
                    p.setTargetDate(LocalDate.parse(row.get("date").toString()));
                    p.setPredictedPrice(Double.parseDouble(row.get("price").toString()));
                    p.setModelUsed(row.get("model").toString());
                    p.setPredictionMadeAt(LocalDate.now());
                    predictions.add(p);
                }
                return predictionRepository.saveAll(predictions);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return new ArrayList<>();
    }
}
