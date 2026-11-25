package com.example.apiprojetointegrador.model;

import jakarta.persistence.*;
import org.springframework.format.annotation.DateTimeFormat;

import java.text.DateFormat;
import java.time.LocalDateTime;

@Entity
@Table(name = "tb_producao")
public class Producao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_producao;
    private LocalDateTime data_hora = LocalDateTime.now();
    private String turno;
    private double pressao_injecao_bar;
    private double temperatura_cilindro_c;
    private double temperatura_molde_c;
    private double consumo_energia_kwh;
    private double materia_prima_kg;
    private Long id_maquina;
    private Long id_registro;

    public Producao() {
    }

    public Producao(LocalDateTime data_hora, String turno, double pressao_injecao_bar, double temperatura_cilindro_c, double temperatura_molde_c, double consumo_energia_kwh, double materia_prima_kg, Long id_maquina, Long id_registro) {
        this.data_hora = data_hora;
        this.turno = turno;
        this.pressao_injecao_bar = pressao_injecao_bar;
        this.temperatura_cilindro_c = temperatura_cilindro_c;
        this.temperatura_molde_c = temperatura_molde_c;
        this.consumo_energia_kwh = consumo_energia_kwh;
        this.materia_prima_kg = materia_prima_kg;
        this.id_maquina = id_maquina;
        this.id_registro = id_registro;
    }

    public Long getId_producao() {
        return id_producao;
    }

    public void setId_producao(Long id_producao) {
        this.id_producao = id_producao;
    }

    public LocalDateTime getData_hora() {
        return data_hora;
    }

    public void setData_hora(LocalDateTime data_hora) {
        this.data_hora = data_hora;
    }

    public String getTurno() {
        return turno;
    }

    public void setTurno(String turno) {
        this.turno = turno;
    }

    public double getPressao_injecao_bar() {
        return pressao_injecao_bar;
    }

    public void setPressao_injecao_bar(double pressao_injecao_bar) {
        this.pressao_injecao_bar = pressao_injecao_bar;
    }

    public double getTemperatura_cilindro_c() {
        return temperatura_cilindro_c;
    }

    public void setTemperatura_cilindro_c(double temperatura_cilindro_c) {
        this.temperatura_cilindro_c = temperatura_cilindro_c;
    }

    public double getTemperatura_molde_c() {
        return temperatura_molde_c;
    }

    public void setTemperatura_molde_c(double temperatura_molde_c) {
        this.temperatura_molde_c = temperatura_molde_c;
    }

    public double getConsumo_energia_kwh() {
        return consumo_energia_kwh;
    }

    public void setConsumo_energia_kwh(double consumo_energia_kwh) {
        this.consumo_energia_kwh = consumo_energia_kwh;
    }

    public double getMateria_prima_kg() {
        return materia_prima_kg;
    }

    public void setMateria_prima_kg(double materia_prima_kg) {
        this.materia_prima_kg = materia_prima_kg;
    }

    public Long getId_maquina() {
        return id_maquina;
    }

    public void setId_maquina(Long id_maquina) {
        this.id_maquina = id_maquina;
    }

    public Long getId_registro() {
        return id_registro;
    }

    public void setId_registro(Long id_registro) {
        this.id_registro = id_registro;
    }
}
