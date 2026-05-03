package com.example.backend.service;

import com.example.backend.model.StockPrice;
import com.example.backend.repository.StockPriceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;
import java.time.LocalDate;
import org.springframework.beans.factory.annotation.Value;

@Service
public class StockService {

    @Autowired
    private StockPriceRepository stockRepository;

    @Value("${ml.engine.url}")
    private String mlEngineUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public List<StockPrice> getHistoricalData(String symbol) {
        if (!stockRepository.existsBySymbol(symbol)) {
            fetchFromMLEngine(symbol);
        }
        return stockRepository.findBySymbolOrderByDateAsc(symbol);
    }

    private void fetchFromMLEngine(String symbol) {
        try {
            String url = mlEngineUrl + "/fetch/" + symbol;
            ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
            
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List<Map<String, Object>> data = (List<Map<String, Object>>) response.getBody().get("data");
                List<StockPrice> prices = new ArrayList<>();
                for (Map<String, Object> row : data) {
                    StockPrice sp = new StockPrice();
                    sp.setSymbol(symbol);
                    sp.setDate(LocalDate.parse(row.get("date").toString()));
                    sp.setOpen(Double.parseDouble(row.get("open").toString()));
                    sp.setHigh(Double.parseDouble(row.get("high").toString()));
                    sp.setLow(Double.parseDouble(row.get("low").toString()));
                    sp.setClose(Double.parseDouble(row.get("close").toString()));
                    sp.setVolume(Long.parseLong(row.get("volume").toString()));
                    prices.add(sp);
                }
                stockRepository.saveAll(prices);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
