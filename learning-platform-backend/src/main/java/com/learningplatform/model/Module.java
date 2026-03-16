package com.learningplatform.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

@Data
@Table("modules")
public class Module {

    @Id
    private Long id;

    private Long courseId;   // Which course this belongs to

    private String title;

    private Integer orderIndex;  // Module order (1,2,3...)
}
