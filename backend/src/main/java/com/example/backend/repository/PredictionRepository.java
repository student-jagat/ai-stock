package com.example.backend.repository;

import com.example.backend.model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PredictionRepository extends JpaRepository<Prediction, Long> {
    List<Prediction> findBySymbolOrderByTargetDateAsc(String symbol);
}
