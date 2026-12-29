export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      absences: {
        Row: {
          approuve_par: string | null
          commentaires: string | null
          created_at: string
          date_debut: string
          date_fin: string
          employe_id: string
          id: string
          motif: string | null
          nombre_jours: number | null
          statut: string
          type_absence: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approuve_par?: string | null
          commentaires?: string | null
          created_at?: string
          date_debut: string
          date_fin: string
          employe_id: string
          id?: string
          motif?: string | null
          nombre_jours?: never
          statut?: string
          type_absence: string
          updated_at?: string
        }
        Update: {
          approuve_par?: string | null
          commentaires?: string | null
          created_at?: string
          date_debut?: string
          date_fin?: string
          employe_id?: string
          id?: string
          motif?: string | null
          nombre_jours?: never
          statut?: string
          type_absence?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "absences_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      accidents_travail: {
        Row: {
          created_at: string | null
          date_accident: string
          date_reprise: string | null
          declaration_cnss: boolean | null
          description: string
          employe_id: string
          fichier_url: string | null
          gravite: string | null
          heure_accident: string | null
          id: string
          jours_arret: number | null
          lieu: string | null
          numero_declaration: string | null
          statut: string | null
          temoins: string | null
          type_blessure: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_accident: string
          date_reprise?: string | null
          declaration_cnss?: boolean | null
          description: string
          employe_id: string
          fichier_url?: string | null
          gravite?: string | null
          heure_accident?: string | null
          id?: string
          jours_arret?: number | null
          lieu?: string | null
          numero_declaration?: string | null
          statut?: string | null
          temoins?: string | null
          type_blessure?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_accident?: string
          date_reprise?: string | null
          declaration_cnss?: boolean | null
          description?: string
          employe_id?: string
          fichier_url?: string | null
          gravite?: string | null
          heure_accident?: string | null
          id?: string
          jours_arret?: number | null
          lieu?: string | null
          numero_declaration?: string | null
          statut?: string | null
          temoins?: string | null
          type_blessure?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accidents_travail_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          ip_address: unknown
          target_id: string | null
          target_type: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          target_id?: string | null
          target_type: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          target_id?: string | null
          target_type?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      affectations_chauffeurs: {
        Row: {
          autorise_par: string | null
          chauffeur_id: string
          created_at: string
          date_debut: string
          date_fin: string | null
          id: string
          motif_changement: string | null
          statut: string
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          autorise_par?: string | null
          chauffeur_id: string
          created_at?: string
          date_debut: string
          date_fin?: string | null
          id?: string
          motif_changement?: string | null
          statut?: string
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          autorise_par?: string | null
          chauffeur_id?: string
          created_at?: string
          date_debut?: string
          date_fin?: string | null
          id?: string
          motif_changement?: string | null
          statut?: string
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "affectations_chauffeurs_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affectations_chauffeurs_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      alertes_rh_config: {
        Row: {
          actif: boolean
          categorie: string
          created_at: string
          delai_jours: number
          id: string
          libelle: string
          type_alerte: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          categorie: string
          created_at?: string
          delai_jours?: number
          id?: string
          libelle: string
          type_alerte: string
          updated_at?: string
        }
        Update: {
          actif?: boolean
          categorie?: string
          created_at?: string
          delai_jours?: number
          id?: string
          libelle?: string
          type_alerte?: string
          updated_at?: string
        }
        Relationships: []
      }
      associes: {
        Row: {
          adresse: string | null
          created_at: string
          email: string | null
          id: string
          nom: string
          pourcentage_participation: number | null
          prenom: string
          statut: string
          telephone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom: string
          pourcentage_participation?: number | null
          prenom: string
          statut?: string
          telephone?: string | null
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom?: string
          pourcentage_participation?: number | null
          prenom?: string
          statut?: string
          telephone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      bons_livraison: {
        Row: {
          associe_id: string | null
          chauffeur_id: string
          chiffre_affaire_associe: number | null
          client_code: string | null
          client_code_total: string | null
          created_at: string
          date_arrivee_prevue: string | null
          date_arrivee_reelle: string | null
          date_chargement_prevue: string | null
          date_chargement_reelle: string | null
          date_dechargement: string | null
          date_depart: string | null
          date_emission: string
          destination: string
          facture: boolean | null
          id: string
          lieu_arrivee: string | null
          lieu_depart: string | null
          manquant_citerne: number | null
          manquant_compteur: number | null
          manquant_cuve: number | null
          manquant_total: number | null
          mission_id: string | null
          montant_facture: number | null
          montant_total: number | null
          numero: string
          numero_tournee: string | null
          observations: string | null
          prix_unitaire: number | null
          produit: string
          quantite_livree: number | null
          quantite_prevue: number
          saisi_par: string | null
          statut: string
          transitaire_nom: string | null
          unite_mesure: string | null
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          associe_id?: string | null
          chauffeur_id: string
          chiffre_affaire_associe?: number | null
          client_code?: string | null
          client_code_total?: string | null
          created_at?: string
          date_arrivee_prevue?: string | null
          date_arrivee_reelle?: string | null
          date_chargement_prevue?: string | null
          date_chargement_reelle?: string | null
          date_dechargement?: string | null
          date_depart?: string | null
          date_emission: string
          destination: string
          facture?: boolean | null
          id?: string
          lieu_arrivee?: string | null
          lieu_depart?: string | null
          manquant_citerne?: number | null
          manquant_compteur?: number | null
          manquant_cuve?: number | null
          manquant_total?: number | null
          mission_id?: string | null
          montant_facture?: number | null
          montant_total?: number | null
          numero: string
          numero_tournee?: string | null
          observations?: string | null
          prix_unitaire?: number | null
          produit: string
          quantite_livree?: number | null
          quantite_prevue: number
          saisi_par?: string | null
          statut?: string
          transitaire_nom?: string | null
          unite_mesure?: string | null
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          associe_id?: string | null
          chauffeur_id?: string
          chiffre_affaire_associe?: number | null
          client_code?: string | null
          client_code_total?: string | null
          created_at?: string
          date_arrivee_prevue?: string | null
          date_arrivee_reelle?: string | null
          date_chargement_prevue?: string | null
          date_chargement_reelle?: string | null
          date_dechargement?: string | null
          date_depart?: string | null
          date_emission?: string
          destination?: string
          facture?: boolean | null
          id?: string
          lieu_arrivee?: string | null
          lieu_depart?: string | null
          manquant_citerne?: number | null
          manquant_compteur?: number | null
          manquant_cuve?: number | null
          manquant_total?: number | null
          mission_id?: string | null
          montant_facture?: number | null
          montant_total?: number | null
          numero?: string
          numero_tournee?: string | null
          observations?: string | null
          prix_unitaire?: number | null
          produit?: string
          quantite_livree?: number | null
          quantite_prevue?: number
          saisi_par?: string | null
          statut?: string
          transitaire_nom?: string | null
          unite_mesure?: string | null
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bons_livraison_associe_id_fkey"
            columns: ["associe_id"]
            isOneToOne: false
            referencedRelation: "associes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bons_livraison_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bons_livraison_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bons_livraison_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      bulletins_paie: {
        Row: {
          autres_primes: number | null
          autres_retenues: number | null
          avance_salaire: number | null
          base_cnss: number
          base_rts: number | null
          complement_mois_precedent: number | null
          cotisation_cnss_employe: number | null
          cotisation_cnss_employeur: number | null
          created_at: string | null
          date_paiement: string | null
          date_validation: string | null
          employe_id: string
          id: string
          irg: number | null
          manquant: number | null
          mode_paiement: string | null
          net_a_payer: number
          numero: string | null
          onfpp: number | null
          periode_id: string
          prime_cherete_vie: number | null
          prime_logement: number | null
          prime_transport: number | null
          retenue_pret: number | null
          rts: number | null
          salaire_base: number
          salaire_brut: number
          salaire_net: number
          statut: string | null
          total_charges_patronales: number | null
          total_indemnites: number | null
          total_primes: number | null
          total_retenues: number | null
          updated_at: string | null
          valide_par: string | null
          versement_forfaitaire: number | null
        }
        ComputedFields: never
        Insert: {
          autres_primes?: number | null
          autres_retenues?: number | null
          avance_salaire?: number | null
          base_cnss?: number
          base_rts?: number | null
          complement_mois_precedent?: number | null
          cotisation_cnss_employe?: number | null
          cotisation_cnss_employeur?: number | null
          created_at?: string | null
          date_paiement?: string | null
          date_validation?: string | null
          employe_id: string
          id?: string
          irg?: number | null
          manquant?: number | null
          mode_paiement?: string | null
          net_a_payer?: number
          numero?: string | null
          onfpp?: number | null
          periode_id: string
          prime_cherete_vie?: number | null
          prime_logement?: number | null
          prime_transport?: number | null
          retenue_pret?: number | null
          rts?: number | null
          salaire_base?: number
          salaire_brut?: number
          salaire_net?: number
          statut?: string | null
          total_charges_patronales?: number | null
          total_indemnites?: number | null
          total_primes?: number | null
          total_retenues?: number | null
          updated_at?: string | null
          valide_par?: string | null
          versement_forfaitaire?: number | null
        }
        Update: {
          autres_primes?: number | null
          autres_retenues?: number | null
          avance_salaire?: number | null
          base_cnss?: number
          base_rts?: number | null
          complement_mois_precedent?: number | null
          cotisation_cnss_employe?: number | null
          cotisation_cnss_employeur?: number | null
          created_at?: string | null
          date_paiement?: string | null
          date_validation?: string | null
          employe_id?: string
          id?: string
          irg?: number | null
          manquant?: number | null
          mode_paiement?: string | null
          net_a_payer?: number
          numero?: string | null
          onfpp?: number | null
          periode_id?: string
          prime_cherete_vie?: number | null
          prime_logement?: number | null
          prime_transport?: number | null
          retenue_pret?: number | null
          rts?: number | null
          salaire_base?: number
          salaire_brut?: number
          salaire_net?: number
          statut?: string | null
          total_charges_patronales?: number | null
          total_indemnites?: number | null
          total_primes?: number | null
          total_retenues?: number | null
          updated_at?: string | null
          valide_par?: string | null
          versement_forfaitaire?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "bulletins_paie_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulletins_paie_periode_id_fkey"
            columns: ["periode_id"]
            isOneToOne: false
            referencedRelation: "periodes_paie"
            referencedColumns: ["id"]
          },
        ]
      }
      bulletins_paie_lignes: {
        Row: {
          base: number | null
          bulletin_id: string
          created_at: string | null
          id: string
          libelle: string
          montant_patronal: number | null
          montant_salarial: number | null
          ordre: number | null
          rubrique_id: string | null
          taux: number | null
          type: string
        }
        ComputedFields: never
        Insert: {
          base?: number | null
          bulletin_id: string
          created_at?: string | null
          id?: string
          libelle: string
          montant_patronal?: number | null
          montant_salarial?: number | null
          ordre?: number | null
          rubrique_id?: string | null
          taux?: number | null
          type: string
        }
        Update: {
          base?: number | null
          bulletin_id?: string
          created_at?: string | null
          id?: string
          libelle?: string
          montant_patronal?: number | null
          montant_salarial?: number | null
          ordre?: number | null
          rubrique_id?: string | null
          taux?: number | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulletins_paie_lignes_bulletin_id_fkey"
            columns: ["bulletin_id"]
            isOneToOne: false
            referencedRelation: "bulletins_paie"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bulletins_paie_lignes_rubrique_id_fkey"
            columns: ["rubrique_id"]
            isOneToOne: false
            referencedRelation: "rubriques_paie"
            referencedColumns: ["id"]
          },
        ]
      }
      carrieres: {
        Row: {
          ancien_poste: string | null
          ancien_salaire: number | null
          ancien_service: string | null
          created_at: string | null
          date_effet: string
          decision_par: string | null
          employe_id: string
          fichier_url: string | null
          id: string
          motif: string | null
          nouveau_poste: string | null
          nouveau_salaire: number | null
          nouveau_service: string | null
          type_evenement: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ancien_poste?: string | null
          ancien_salaire?: number | null
          ancien_service?: string | null
          created_at?: string | null
          date_effet: string
          decision_par?: string | null
          employe_id: string
          fichier_url?: string | null
          id?: string
          motif?: string | null
          nouveau_poste?: string | null
          nouveau_salaire?: number | null
          nouveau_service?: string | null
          type_evenement: string
          updated_at?: string | null
        }
        Update: {
          ancien_poste?: string | null
          ancien_salaire?: number | null
          ancien_service?: string | null
          created_at?: string | null
          date_effet?: string
          decision_par?: string | null
          employe_id?: string
          fichier_url?: string | null
          id?: string
          motif?: string | null
          nouveau_poste?: string | null
          nouveau_salaire?: number | null
          nouveau_service?: string | null
          type_evenement?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "carrieres_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      chargements: {
        Row: {
          chauffeur_id: string
          client_nom: string
          created_at: string
          created_by: string | null
          date_heure_chargement: string
          id: string
          lieu_chargement: string
          lieu_livraison: string
          mission_id: string
          numero: string
          observations: string | null
          statut: string
          type_chargement: string
          unite_mesure: string
          updated_at: string
          vehicule_id: string
          volume_poids: number
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          client_nom: string
          created_at?: string
          created_by?: string | null
          date_heure_chargement: string
          id?: string
          lieu_chargement: string
          lieu_livraison: string
          mission_id: string
          numero: string
          observations?: string | null
          statut?: string
          type_chargement: string
          unite_mesure?: string
          updated_at?: string
          vehicule_id: string
          volume_poids: number
        }
        Update: {
          chauffeur_id?: string
          client_nom?: string
          created_at?: string
          created_by?: string | null
          date_heure_chargement?: string
          id?: string
          lieu_chargement?: string
          lieu_livraison?: string
          mission_id?: string
          numero?: string
          observations?: string | null
          statut?: string
          type_chargement?: string
          unite_mesure?: string
          updated_at?: string
          vehicule_id?: string
          volume_poids?: number
        }
        Relationships: [
          {
            foreignKeyName: "chargements_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chargements_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chargements_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      chargements_historique: {
        Row: {
          action: string
          ancien_statut: string | null
          chargement_id: string
          created_at: string
          details: string | null
          id: string
          nouveau_statut: string | null
          utilisateur_nom: string | null
          utilisateur_role: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          ancien_statut?: string | null
          chargement_id: string
          created_at?: string
          details?: string | null
          id?: string
          nouveau_statut?: string | null
          utilisateur_nom?: string | null
          utilisateur_role?: string | null
        }
        Update: {
          action?: string
          ancien_statut?: string | null
          chargement_id?: string
          created_at?: string
          details?: string | null
          id?: string
          nouveau_statut?: string | null
          utilisateur_nom?: string | null
          utilisateur_role?: string | null
        }
        Relationships: []
      }
      chauffeurs: {
        Row: {
          adresse: string | null
          age: number | null
          base_chauffeur: string | null
          code_postal: string | null
          contrat_url: string | null
          created_at: string | null
          date_debut_statut: string | null
          date_embauche: string | null
          date_expiration_permis: string
          date_fin_statut: string | null
          date_naissance: string | null
          date_obtention_permis: string | null
          email: string | null
          filiation: string | null
          fonction: string | null
          groupe_sanguin: string | null
          id: string
          id_conducteur: string | null
          immatricule_cnss: string | null
          lieu_naissance: string | null
          matricule: string | null
          nationalite: string | null
          nom: string
          numero_permis: string
          photo_url: string | null
          prenom: string
          signature_url: string | null
          statut: string | null
          statut_disponibilite: string | null
          statut_matrimonial: string | null
          telephone: string
          type_contrat: string | null
          type_permis: string[]
          updated_at: string | null
          urgence_nom: string | null
          urgence_prenom: string | null
          urgence_telephone: string | null
          vehicule_assigne: string | null
          ville: string | null
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          age?: number | null
          base_chauffeur?: string | null
          code_postal?: string | null
          contrat_url?: string | null
          created_at?: string | null
          date_debut_statut?: string | null
          date_embauche?: string | null
          date_expiration_permis: string
          date_fin_statut?: string | null
          date_naissance?: string | null
          date_obtention_permis?: string | null
          email?: string | null
          filiation?: string | null
          fonction?: string | null
          groupe_sanguin?: string | null
          id?: string
          id_conducteur?: string | null
          immatricule_cnss?: string | null
          lieu_naissance?: string | null
          matricule?: string | null
          nationalite?: string | null
          nom: string
          numero_permis: string
          photo_url?: string | null
          prenom: string
          signature_url?: string | null
          statut?: string | null
          statut_disponibilite?: string | null
          statut_matrimonial?: string | null
          telephone: string
          type_contrat?: string | null
          type_permis?: string[]
          updated_at?: string | null
          urgence_nom?: string | null
          urgence_prenom?: string | null
          urgence_telephone?: string | null
          vehicule_assigne?: string | null
          ville?: string | null
        }
        Update: {
          adresse?: string | null
          age?: number | null
          base_chauffeur?: string | null
          code_postal?: string | null
          contrat_url?: string | null
          created_at?: string | null
          date_debut_statut?: string | null
          date_embauche?: string | null
          date_expiration_permis?: string
          date_fin_statut?: string | null
          date_naissance?: string | null
          date_obtention_permis?: string | null
          email?: string | null
          filiation?: string | null
          fonction?: string | null
          groupe_sanguin?: string | null
          id?: string
          id_conducteur?: string | null
          immatricule_cnss?: string | null
          lieu_naissance?: string | null
          matricule?: string | null
          nationalite?: string | null
          nom?: string
          numero_permis?: string
          photo_url?: string | null
          prenom?: string
          signature_url?: string | null
          statut?: string | null
          statut_disponibilite?: string | null
          statut_matrimonial?: string | null
          telephone?: string
          type_contrat?: string | null
          type_permis?: string[]
          updated_at?: string | null
          urgence_nom?: string | null
          urgence_prenom?: string | null
          urgence_telephone?: string | null
          vehicule_assigne?: string | null
          ville?: string | null
        }
        Relationships: []
      }
      chauffeurs_statut_historique: {
        Row: {
          ancien_statut: string | null
          chauffeur_id: string | null
          created_at: string | null
          created_by: string | null
          date_debut: string
          date_fin: string | null
          id: string
          motif: string | null
          nouveau_statut: string
        }
        ComputedFields: never
        Insert: {
          ancien_statut?: string | null
          chauffeur_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_debut: string
          date_fin?: string | null
          id?: string
          motif?: string | null
          nouveau_statut: string
        }
        Update: {
          ancien_statut?: string | null
          chauffeur_id?: string | null
          created_at?: string | null
          created_by?: string | null
          date_debut?: string
          date_fin?: string | null
          id?: string
          motif?: string | null
          nouveau_statut?: string
        }
        Relationships: [
          {
            foreignKeyName: "chauffeurs_statut_historique_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          adresse: string | null
          code_postal: string | null
          contact: string | null
          created_at: string
          email: string | null
          id: string
          nom: string
          societe: string | null
          updated_at: string
          ville: string | null
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          code_postal?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom: string
          societe?: string | null
          updated_at?: string
          ville?: string | null
        }
        Update: {
          adresse?: string | null
          code_postal?: string | null
          contact?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom?: string
          societe?: string | null
          updated_at?: string
          ville?: string | null
        }
        Relationships: []
      }
      clients_total: {
        Row: {
          adresse: string | null
          code_client: string
          contact_nom: string | null
          created_at: string
          destination: string
          id: string
          nom_client: string
          telephone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          code_client: string
          contact_nom?: string | null
          created_at?: string
          destination: string
          id?: string
          nom_client: string
          telephone?: string | null
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          code_client?: string
          contact_nom?: string | null
          created_at?: string
          destination?: string
          id?: string
          nom_client?: string
          telephone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cnss_declarations: {
        Row: {
          annee: number
          cotisation_patronale: number | null
          cotisation_salariale: number | null
          created_at: string | null
          date_declaration: string | null
          date_paiement: string | null
          id: string
          masse_salariale: number | null
          mois: number
          nombre_employes: number | null
          numero_bordereau: string | null
          periode_id: string | null
          statut: string | null
          total_cotisation: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          annee: number
          cotisation_patronale?: number | null
          cotisation_salariale?: number | null
          created_at?: string | null
          date_declaration?: string | null
          date_paiement?: string | null
          id?: string
          masse_salariale?: number | null
          mois: number
          nombre_employes?: number | null
          numero_bordereau?: string | null
          periode_id?: string | null
          statut?: string | null
          total_cotisation?: number | null
          updated_at?: string | null
        }
        Update: {
          annee?: number
          cotisation_patronale?: number | null
          cotisation_salariale?: number | null
          created_at?: string | null
          date_declaration?: string | null
          date_paiement?: string | null
          id?: string
          masse_salariale?: number | null
          mois?: number
          nombre_employes?: number | null
          numero_bordereau?: string | null
          periode_id?: string | null
          statut?: string | null
          total_cotisation?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cnss_declarations_periode_id_fkey"
            columns: ["periode_id"]
            isOneToOne: false
            referencedRelation: "periodes_paie"
            referencedColumns: ["id"]
          },
        ]
      }
      competences: {
        Row: {
          categorie: string
          created_at: string
          description: string | null
          id: string
          libelle: string
          niveau_requis: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categorie?: string
          created_at?: string
          description?: string | null
          id?: string
          libelle: string
          niveau_requis?: number | null
          updated_at?: string
        }
        Update: {
          categorie?: string
          created_at?: string
          description?: string | null
          id?: string
          libelle?: string
          niveau_requis?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      competences_employes: {
        Row: {
          annees_experience: number | null
          certifie: boolean
          commentaire: string | null
          competence_id: string
          created_at: string
          date_evaluation: string | null
          employe_id: string
          id: string
          niveau: number
          potentiel: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annees_experience?: number | null
          certifie?: boolean
          commentaire?: string | null
          competence_id: string
          created_at?: string
          date_evaluation?: string | null
          employe_id: string
          id?: string
          niveau?: number
          potentiel?: number | null
          updated_at?: string
        }
        Update: {
          annees_experience?: number | null
          certifie?: boolean
          commentaire?: string | null
          competence_id?: string
          created_at?: string
          date_evaluation?: string | null
          employe_id?: string
          id?: string
          niveau?: number
          potentiel?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "competences_employes_competence_id_fkey"
            columns: ["competence_id"]
            isOneToOne: false
            referencedRelation: "competences"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competences_employes_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      config_paie: {
        Row: {
          categorie: string | null
          cle: string
          description: string | null
          id: string
          updated_at: string | null
          valeur: string
        }
        ComputedFields: never
        Insert: {
          categorie?: string | null
          cle: string
          description?: string | null
          id?: string
          updated_at?: string | null
          valeur: string
        }
        Update: {
          categorie?: string | null
          cle?: string
          description?: string | null
          id?: string
          updated_at?: string | null
          valeur?: string
        }
        Relationships: []
      }
      conges: {
        Row: {
          approuve_par: string | null
          commentaires: string | null
          created_at: string | null
          date_approbation: string | null
          date_debut: string
          date_fin: string
          employe_id: string
          id: string
          motif: string | null
          nombre_jours: number | null
          statut: string | null
          type_conge: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approuve_par?: string | null
          commentaires?: string | null
          created_at?: string | null
          date_approbation?: string | null
          date_debut: string
          date_fin: string
          employe_id: string
          id?: string
          motif?: string | null
          nombre_jours?: number | null
          statut?: string | null
          type_conge: string
          updated_at?: string | null
        }
        Update: {
          approuve_par?: string | null
          commentaires?: string | null
          created_at?: string | null
          date_approbation?: string | null
          date_debut?: string
          date_fin?: string
          employe_id?: string
          id?: string
          motif?: string | null
          nombre_jours?: number | null
          statut?: string | null
          type_conge?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conges_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      contrats: {
        Row: {
          created_at: string | null
          date_debut: string
          date_fin: string | null
          date_renouvellement: string | null
          devise: string | null
          duree_periode_essai: number | null
          employe_id: string
          fichier_url: string | null
          id: string
          motif_fin: string | null
          salaire_base: number | null
          statut: string | null
          type_contrat: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_debut: string
          date_fin?: string | null
          date_renouvellement?: string | null
          devise?: string | null
          duree_periode_essai?: number | null
          employe_id: string
          fichier_url?: string | null
          id?: string
          motif_fin?: string | null
          salaire_base?: number | null
          statut?: string | null
          type_contrat?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_debut?: string
          date_fin?: string | null
          date_renouvellement?: string | null
          devise?: string | null
          duree_periode_essai?: number | null
          employe_id?: string
          fichier_url?: string | null
          id?: string
          motif_fin?: string | null
          salaire_base?: number | null
          statut?: string | null
          type_contrat?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contrats_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      controles_annuels: {
        Row: {
          action_corrective: string | null
          conducteur_contact: string | null
          conducteur_nom: string | null
          created_at: string
          created_by: string | null
          created_by_nom: string | null
          date_contre_visite: string | null
          date_controle: string
          date_correction: string | null
          date_correction_prevue: string | null
          date_prochain_controle: string | null
          documents: NonNullable<Json>
          equipement_id: string | null
          equipement_remorque_id: string | null
          id: string
          immatriculation_remorque: string | null
          immatriculation_tracteur: string | null
          motif_rejet: string | null
          observations: string | null
          responsable_action: string | null
          resultat: string
          resultat_contre_visite: string | null
          updated_at: string
          updated_by: string | null
          updated_by_nom: string | null
        }
        ComputedFields: never
        Insert: {
          action_corrective?: string | null
          conducteur_contact?: string | null
          conducteur_nom?: string | null
          created_at?: string
          created_by?: string | null
          created_by_nom?: string | null
          date_contre_visite?: string | null
          date_controle: string
          date_correction?: string | null
          date_correction_prevue?: string | null
          date_prochain_controle?: string | null
          documents?: NonNullable<Json>
          equipement_id?: string | null
          equipement_remorque_id?: string | null
          id?: string
          immatriculation_remorque?: string | null
          immatriculation_tracteur?: string | null
          motif_rejet?: string | null
          observations?: string | null
          responsable_action?: string | null
          resultat?: string
          resultat_contre_visite?: string | null
          updated_at?: string
          updated_by?: string | null
          updated_by_nom?: string | null
        }
        Update: {
          action_corrective?: string | null
          conducteur_contact?: string | null
          conducteur_nom?: string | null
          created_at?: string
          created_by?: string | null
          created_by_nom?: string | null
          date_contre_visite?: string | null
          date_controle?: string
          date_correction?: string | null
          date_correction_prevue?: string | null
          date_prochain_controle?: string | null
          documents?: NonNullable<Json>
          equipement_id?: string | null
          equipement_remorque_id?: string | null
          id?: string
          immatriculation_remorque?: string | null
          immatriculation_tracteur?: string | null
          motif_rejet?: string | null
          observations?: string | null
          responsable_action?: string | null
          resultat?: string
          resultat_contre_visite?: string | null
          updated_at?: string
          updated_by?: string | null
          updated_by_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "controles_annuels_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controles_annuels_equipement_remorque_id_fkey"
            columns: ["equipement_remorque_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
        ]
      }
      controles_historique: {
        Row: {
          controle_id: string
          created_at: string
          date_controle: string | null
          date_prochain_controle: string | null
          documents: Json | null
          enregistre_par: string | null
          id: string
          motif_rejet: string | null
          observations: string | null
          resultat: string | null
          type_controle: string
        }
        ComputedFields: never
        Insert: {
          controle_id: string
          created_at?: string
          date_controle?: string | null
          date_prochain_controle?: string | null
          documents?: Json | null
          enregistre_par?: string | null
          id?: string
          motif_rejet?: string | null
          observations?: string | null
          resultat?: string | null
          type_controle: string
        }
        Update: {
          controle_id?: string
          created_at?: string
          date_controle?: string | null
          date_prochain_controle?: string | null
          documents?: Json | null
          enregistre_par?: string | null
          id?: string
          motif_rejet?: string | null
          observations?: string | null
          resultat?: string | null
          type_controle?: string
        }
        Relationships: []
      }
      controles_hsse: {
        Row: {
          absence_danger_visible: boolean | null
          absence_fuite: boolean | null
          citerne_proprete_exterieure: boolean | null
          citerne_proprete_interieure: boolean | null
          commentaires: string | null
          conforme: boolean | null
          controleur_nom: string | null
          created_at: string
          danger_visible_absent: boolean | null
          date_controle: string
          equipements_securite_complets: boolean | null
          extincteur_date_validite_ok: boolean | null
          extincteur_emplacement_ok: boolean | null
          extincteur_pression_ok: boolean | null
          extincteurs_ok: boolean | null
          fuite_carburant_absente: boolean | null
          fuite_huile_absente: boolean | null
          gilets_etat_visible: boolean | null
          gilets_fluorescents_ok: boolean | null
          gilets_nombre_suffisant: boolean | null
          id: string
          points_bloquants: string[] | null
          proprete_citerne: boolean | null
          securite_generale_ok: boolean | null
          triangle_signalisation_etat_ok: boolean | null
          triangle_signalisation_ok: boolean | null
          triangle_signalisation_present: boolean | null
          trousse_secours_complete: boolean | null
          trousse_secours_date_ok: boolean | null
          trousse_secours_ok: boolean | null
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          absence_danger_visible?: boolean | null
          absence_fuite?: boolean | null
          citerne_proprete_exterieure?: boolean | null
          citerne_proprete_interieure?: boolean | null
          commentaires?: string | null
          conforme?: boolean | null
          controleur_nom?: string | null
          created_at?: string
          danger_visible_absent?: boolean | null
          date_controle?: string
          equipements_securite_complets?: boolean | null
          extincteur_date_validite_ok?: boolean | null
          extincteur_emplacement_ok?: boolean | null
          extincteur_pression_ok?: boolean | null
          extincteurs_ok?: boolean | null
          fuite_carburant_absente?: boolean | null
          fuite_huile_absente?: boolean | null
          gilets_etat_visible?: boolean | null
          gilets_fluorescents_ok?: boolean | null
          gilets_nombre_suffisant?: boolean | null
          id?: string
          points_bloquants?: string[] | null
          proprete_citerne?: boolean | null
          securite_generale_ok?: boolean | null
          triangle_signalisation_etat_ok?: boolean | null
          triangle_signalisation_ok?: boolean | null
          triangle_signalisation_present?: boolean | null
          trousse_secours_complete?: boolean | null
          trousse_secours_date_ok?: boolean | null
          trousse_secours_ok?: boolean | null
          vehicule_id: string
        }
        Update: {
          absence_danger_visible?: boolean | null
          absence_fuite?: boolean | null
          citerne_proprete_exterieure?: boolean | null
          citerne_proprete_interieure?: boolean | null
          commentaires?: string | null
          conforme?: boolean | null
          controleur_nom?: string | null
          created_at?: string
          danger_visible_absent?: boolean | null
          date_controle?: string
          equipements_securite_complets?: boolean | null
          extincteur_date_validite_ok?: boolean | null
          extincteur_emplacement_ok?: boolean | null
          extincteur_pression_ok?: boolean | null
          extincteurs_ok?: boolean | null
          fuite_carburant_absente?: boolean | null
          fuite_huile_absente?: boolean | null
          gilets_etat_visible?: boolean | null
          gilets_fluorescents_ok?: boolean | null
          gilets_nombre_suffisant?: boolean | null
          id?: string
          points_bloquants?: string[] | null
          proprete_citerne?: boolean | null
          securite_generale_ok?: boolean | null
          triangle_signalisation_etat_ok?: boolean | null
          triangle_signalisation_ok?: boolean | null
          triangle_signalisation_present?: boolean | null
          trousse_secours_complete?: boolean | null
          trousse_secours_date_ok?: boolean | null
          trousse_secours_ok?: boolean | null
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "controles_hsse_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      controles_inopines: {
        Row: {
          chauffeur_id: string
          confirmation_chauffeur: boolean | null
          confirmation_controleur: boolean | null
          controleur_id: string | null
          created_at: string
          date_controle: string
          id: string
          latitude: number | null
          lieu_controle: string | null
          local_id: string | null
          longitude: number | null
          observations: string | null
          signature_chauffeur_date: string | null
          signature_chauffeur_url: string | null
          signature_controleur_date: string | null
          signature_controleur_url: string | null
          statut: string
          sync_status: string | null
          type_controle: string
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          confirmation_chauffeur?: boolean | null
          confirmation_controleur?: boolean | null
          controleur_id?: string | null
          created_at?: string
          date_controle?: string
          id?: string
          latitude?: number | null
          lieu_controle?: string | null
          local_id?: string | null
          longitude?: number | null
          observations?: string | null
          signature_chauffeur_date?: string | null
          signature_chauffeur_url?: string | null
          signature_controleur_date?: string | null
          signature_controleur_url?: string | null
          statut?: string
          sync_status?: string | null
          type_controle?: string
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          chauffeur_id?: string
          confirmation_chauffeur?: boolean | null
          confirmation_controleur?: boolean | null
          controleur_id?: string | null
          created_at?: string
          date_controle?: string
          id?: string
          latitude?: number | null
          lieu_controle?: string | null
          local_id?: string | null
          longitude?: number | null
          observations?: string | null
          signature_chauffeur_date?: string | null
          signature_chauffeur_url?: string | null
          signature_controleur_date?: string | null
          signature_controleur_url?: string | null
          statut?: string
          sync_status?: string | null
          type_controle?: string
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "controles_inopines_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controles_inopines_controleur_id_fkey"
            columns: ["controleur_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controles_inopines_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      controles_inopines_items: {
        Row: {
          categorie: string
          code_point: string
          commentaire: string | null
          control_id: string
          created_at: string
          id: string
          is_conforme: boolean | null
          is_critical: boolean
          libelle: string
          medias: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categorie: string
          code_point: string
          commentaire?: string | null
          control_id: string
          created_at?: string
          id?: string
          is_conforme?: boolean | null
          is_critical?: boolean
          libelle: string
          medias?: Json | null
          updated_at?: string
        }
        Update: {
          categorie?: string
          code_point?: string
          commentaire?: string | null
          control_id?: string
          created_at?: string
          id?: string
          is_conforme?: boolean | null
          is_critical?: boolean
          libelle?: string
          medias?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "controles_inopines_items_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "controles_inopines"
            referencedColumns: ["id"]
          },
        ]
      }
      controles_obc: {
        Row: {
          acceleration_excessive: number | null
          anomalies_techniques: number | null
          chauffeur_id: string
          commentaires: string | null
          conduite_continue_4h30: number | null
          conduite_continue_sans_pause: number | null
          conduite_nuit_22h_6h: number | null
          conduite_nuit_non_autorisee: number | null
          conforme: boolean | null
          controleur_nom: string | null
          created_at: string
          date_controle: string
          document_safe_to_load_url: string | null
          exces_vitesse_campagne: number | null
          exces_vitesse_urbain: number | null
          freinage_brusque: number | null
          id: string
          pause_45min_non_respectee: number | null
          pause_reglementaire_non_respectee: number | null
          repos_hebdomadaire_45h_non_respecte: number | null
          repos_journalier_11h_non_respecte: number | null
          safe_to_load_valide: boolean | null
          score_global: number | null
          temps_conduite_4h30_depasse: number | null
          temps_conduite_depasse: number | null
          vehicule_id: string
          vitesse_campagne_50_depassements: number | null
          vitesse_urbain_30_depassements: number | null
        }
        ComputedFields: never
        Insert: {
          acceleration_excessive?: number | null
          anomalies_techniques?: number | null
          chauffeur_id: string
          commentaires?: string | null
          conduite_continue_4h30?: number | null
          conduite_continue_sans_pause?: number | null
          conduite_nuit_22h_6h?: number | null
          conduite_nuit_non_autorisee?: number | null
          conforme?: boolean | null
          controleur_nom?: string | null
          created_at?: string
          date_controle?: string
          document_safe_to_load_url?: string | null
          exces_vitesse_campagne?: number | null
          exces_vitesse_urbain?: number | null
          freinage_brusque?: number | null
          id?: string
          pause_45min_non_respectee?: number | null
          pause_reglementaire_non_respectee?: number | null
          repos_hebdomadaire_45h_non_respecte?: number | null
          repos_journalier_11h_non_respecte?: number | null
          safe_to_load_valide?: boolean | null
          score_global?: number | null
          temps_conduite_4h30_depasse?: number | null
          temps_conduite_depasse?: number | null
          vehicule_id: string
          vitesse_campagne_50_depassements?: number | null
          vitesse_urbain_30_depassements?: number | null
        }
        Update: {
          acceleration_excessive?: number | null
          anomalies_techniques?: number | null
          chauffeur_id?: string
          commentaires?: string | null
          conduite_continue_4h30?: number | null
          conduite_continue_sans_pause?: number | null
          conduite_nuit_22h_6h?: number | null
          conduite_nuit_non_autorisee?: number | null
          conforme?: boolean | null
          controleur_nom?: string | null
          created_at?: string
          date_controle?: string
          document_safe_to_load_url?: string | null
          exces_vitesse_campagne?: number | null
          exces_vitesse_urbain?: number | null
          freinage_brusque?: number | null
          id?: string
          pause_45min_non_respectee?: number | null
          pause_reglementaire_non_respectee?: number | null
          repos_hebdomadaire_45h_non_respecte?: number | null
          repos_journalier_11h_non_respecte?: number | null
          safe_to_load_valide?: boolean | null
          score_global?: number | null
          temps_conduite_4h30_depasse?: number | null
          temps_conduite_depasse?: number | null
          vehicule_id?: string
          vitesse_campagne_50_depassements?: number | null
          vitesse_urbain_30_depassements?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "controles_obc_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "controles_obc_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_group: boolean
          name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      devis: {
        Row: {
          client_email: string | null
          client_nom: string
          client_societe: string | null
          created_at: string
          date_creation: string
          date_validite: string
          description: string
          id: string
          montant_ht: number
          montant_ttc: number
          montant_tva: number
          numero: string
          observations: string | null
          statut: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          client_nom: string
          client_societe?: string | null
          created_at?: string
          date_creation: string
          date_validite: string
          description: string
          id?: string
          montant_ht?: number
          montant_ttc?: number
          montant_tva?: number
          numero: string
          observations?: string | null
          statut?: string
          updated_at?: string
        }
        Update: {
          client_email?: string | null
          client_nom?: string
          client_societe?: string | null
          created_at?: string
          date_creation?: string
          date_validite?: string
          description?: string
          id?: string
          montant_ht?: number
          montant_ttc?: number
          montant_tva?: number
          numero?: string
          observations?: string | null
          statut?: string
          updated_at?: string
        }
        Relationships: []
      }
      diagnostics_maintenance: {
        Row: {
          commentaires: string | null
          cout_reparation: number | null
          created_at: string
          date_diagnostic: string
          description_panne: string | null
          duree_reparation_estimee: number | null
          duree_reparation_reelle: number | null
          id: string
          pieces_changees: string[] | null
          statut: string
          technicien_nom: string | null
          type_panne: string | null
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          commentaires?: string | null
          cout_reparation?: number | null
          created_at?: string
          date_diagnostic?: string
          description_panne?: string | null
          duree_reparation_estimee?: number | null
          duree_reparation_reelle?: number | null
          id?: string
          pieces_changees?: string[] | null
          statut?: string
          technicien_nom?: string | null
          type_panne?: string | null
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          commentaires?: string | null
          cout_reparation?: number | null
          created_at?: string
          date_diagnostic?: string
          description_panne?: string | null
          duree_reparation_estimee?: number | null
          duree_reparation_reelle?: number | null
          id?: string
          pieces_changees?: string[] | null
          statut?: string
          technicien_nom?: string | null
          type_panne?: string | null
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnostics_maintenance_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          alerte_expiration_envoyee: boolean | null
          chauffeur_id: string | null
          commentaire: string | null
          created_at: string | null
          date_delivrance: string | null
          date_expiration: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          jours_avant_expiration: number | null
          nom: string
          statut: string | null
          taille: number
          type: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          alerte_expiration_envoyee?: boolean | null
          chauffeur_id?: string | null
          commentaire?: string | null
          created_at?: string | null
          date_delivrance?: string | null
          date_expiration?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          jours_avant_expiration?: number | null
          nom: string
          statut?: string | null
          taille: number
          type: string
          url?: string | null
        }
        Update: {
          alerte_expiration_envoyee?: boolean | null
          chauffeur_id?: string | null
          commentaire?: string | null
          created_at?: string | null
          date_delivrance?: string | null
          date_expiration?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          jours_avant_expiration?: number | null
          nom?: string
          statut?: string | null
          taille?: number
          type?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_rh: {
        Row: {
          commentaire: string | null
          created_at: string
          created_by: string | null
          date_emission: string | null
          date_expiration: string | null
          employe_id: string
          fichier_nom: string | null
          fichier_url: string | null
          id: string
          numero_document: string | null
          statut: string
          type_document: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_emission?: string | null
          date_expiration?: string | null
          employe_id: string
          fichier_nom?: string | null
          fichier_url?: string | null
          id?: string
          numero_document?: string | null
          statut?: string
          type_document: string
          updated_at?: string
        }
        Update: {
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_emission?: string | null
          date_expiration?: string | null
          employe_id?: string
          fichier_nom?: string | null
          fichier_url?: string | null
          id?: string
          numero_document?: string | null
          statut?: string
          type_document?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_rh_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_societe: {
        Row: {
          alerte_15j_envoyee: boolean | null
          alerte_30j_envoyee: boolean | null
          alerte_7j_envoyee: boolean | null
          autorite_emettrice: string | null
          categorie_id: string | null
          commentaires: string | null
          created_at: string
          created_by: string | null
          date_creation: string | null
          date_delivrance: string | null
          date_expiration: string | null
          description: string | null
          id: string
          nom: string
          numero_reference: string | null
          societe_id: string | null
          statut: Database["public"]["Enums"]["document_societe_statut"] | null
          type_document: string
          updated_at: string
          updated_by: string | null
          version_actuelle: number | null
        }
        ComputedFields: never
        Insert: {
          alerte_15j_envoyee?: boolean | null
          alerte_30j_envoyee?: boolean | null
          alerte_7j_envoyee?: boolean | null
          autorite_emettrice?: string | null
          categorie_id?: string | null
          commentaires?: string | null
          created_at?: string
          created_by?: string | null
          date_creation?: string | null
          date_delivrance?: string | null
          date_expiration?: string | null
          description?: string | null
          id?: string
          nom: string
          numero_reference?: string | null
          societe_id?: string | null
          statut?: Database["public"]["Enums"]["document_societe_statut"] | null
          type_document: string
          updated_at?: string
          updated_by?: string | null
          version_actuelle?: number | null
        }
        Update: {
          alerte_15j_envoyee?: boolean | null
          alerte_30j_envoyee?: boolean | null
          alerte_7j_envoyee?: boolean | null
          autorite_emettrice?: string | null
          categorie_id?: string | null
          commentaires?: string | null
          created_at?: string
          created_by?: string | null
          date_creation?: string | null
          date_delivrance?: string | null
          date_expiration?: string | null
          description?: string | null
          id?: string
          nom?: string
          numero_reference?: string | null
          societe_id?: string | null
          statut?: Database["public"]["Enums"]["document_societe_statut"] | null
          type_document?: string
          updated_at?: string
          updated_by?: string | null
          version_actuelle?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_societe_categorie_id_fkey"
            columns: ["categorie_id"]
            isOneToOne: false
            referencedRelation: "documents_societe_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_societe_societe_id_fkey"
            columns: ["societe_id"]
            isOneToOne: false
            referencedRelation: "societes"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_societe_audit: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          document_id: string | null
          id: string
          ip_address: unknown
          societe_id: string | null
          utilisateur_id: string | null
          utilisateur_nom: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          document_id?: string | null
          id?: string
          ip_address?: unknown
          societe_id?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          document_id?: string | null
          id?: string
          ip_address?: unknown
          societe_id?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_societe_audit_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents_societe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_societe_audit_societe_id_fkey"
            columns: ["societe_id"]
            isOneToOne: false
            referencedRelation: "societes"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_societe_categories: {
        Row: {
          couleur: string | null
          created_at: string
          description: string | null
          icone: string | null
          id: string
          nom: string
          ordre: number | null
        }
        ComputedFields: never
        Insert: {
          couleur?: string | null
          created_at?: string
          description?: string | null
          icone?: string | null
          id?: string
          nom: string
          ordre?: number | null
        }
        Update: {
          couleur?: string | null
          created_at?: string
          description?: string | null
          icone?: string | null
          id?: string
          nom?: string
          ordre?: number | null
        }
        Relationships: []
      }
      documents_societe_fichiers: {
        Row: {
          created_at: string
          document_id: string
          id: string
          nom_fichier: string
          nom_original: string | null
          ordre: number | null
          taille: number | null
          type_mime: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          id?: string
          nom_fichier: string
          nom_original?: string | null
          ordre?: number | null
          taille?: number | null
          type_mime?: string | null
          url: string
        }
        Update: {
          created_at?: string
          document_id?: string
          id?: string
          nom_fichier?: string
          nom_original?: string | null
          ordre?: number | null
          taille?: number | null
          type_mime?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_societe_fichiers_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents_societe"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_societe_versions: {
        Row: {
          date_modification: string
          description: string | null
          document_id: string
          fichiers: Json | null
          id: string
          modifie_par: string | null
          modifie_par_nom: string | null
          motif_modification: string | null
          nom: string | null
          numero_version: number
        }
        ComputedFields: never
        Insert: {
          date_modification?: string
          description?: string | null
          document_id: string
          fichiers?: Json | null
          id?: string
          modifie_par?: string | null
          modifie_par_nom?: string | null
          motif_modification?: string | null
          nom?: string | null
          numero_version: number
        }
        Update: {
          date_modification?: string
          description?: string | null
          document_id?: string
          fichiers?: Json | null
          id?: string
          modifie_par?: string | null
          modifie_par_nom?: string | null
          motif_modification?: string | null
          nom?: string | null
          numero_version?: number
        }
        Relationships: [
          {
            foreignKeyName: "documents_societe_versions_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents_societe"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_vehicules: {
        Row: {
          commentaire: string | null
          created_at: string
          date_delivrance: string | null
          date_expiration: string | null
          id: string
          nom: string
          statut: string | null
          taille: number | null
          type: string
          url: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          created_at?: string
          date_delivrance?: string | null
          date_expiration?: string | null
          id?: string
          nom: string
          statut?: string | null
          taille?: number | null
          type: string
          url: string
          vehicule_id: string
        }
        Update: {
          commentaire?: string | null
          created_at?: string
          date_delivrance?: string | null
          date_expiration?: string | null
          id?: string
          nom?: string
          statut?: string | null
          taille?: number | null
          type?: string
          url?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_vehicules_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      documents_vehicules_temp: {
        Row: {
          created_at: string
          date_expiration: string | null
          has_expiration: boolean | null
          id: string
          nom: string
          type: string
          updated_at: string
          url: string | null
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_expiration?: string | null
          has_expiration?: boolean | null
          id?: string
          nom: string
          type: string
          updated_at?: string
          url?: string | null
          vehicule_id: string
        }
        Update: {
          created_at?: string
          date_expiration?: string | null
          has_expiration?: boolean | null
          id?: string
          nom?: string
          type?: string
          updated_at?: string
          url?: string | null
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_vehicules_temp_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      droits_conges: {
        Row: {
          annee: number
          commentaire: string | null
          created_at: string
          employe_id: string
          id: string
          jours_acquis: number
          jours_consommes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee: number
          commentaire?: string | null
          created_at?: string
          employe_id: string
          id?: string
          jours_acquis?: number
          jours_consommes?: number
          updated_at?: string
        }
        Update: {
          annee?: number
          commentaire?: string | null
          created_at?: string
          employe_id?: string
          id?: string
          jours_acquis?: number
          jours_consommes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "droits_conges_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      elements_salaire: {
        Row: {
          autres_primes: number | null
          created_at: string | null
          date_effet: string
          devise: string | null
          employe_id: string
          id: string
          indemnite_repas: number | null
          prime_anciennete: number | null
          prime_logement: number | null
          prime_rendement: number | null
          prime_risque: number | null
          prime_transport: number | null
          salaire_base: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          autres_primes?: number | null
          created_at?: string | null
          date_effet: string
          devise?: string | null
          employe_id: string
          id?: string
          indemnite_repas?: number | null
          prime_anciennete?: number | null
          prime_logement?: number | null
          prime_rendement?: number | null
          prime_risque?: number | null
          prime_transport?: number | null
          salaire_base?: number
          updated_at?: string | null
        }
        Update: {
          autres_primes?: number | null
          created_at?: string | null
          date_effet?: string
          devise?: string | null
          employe_id?: string
          id?: string
          indemnite_repas?: number | null
          prime_anciennete?: number | null
          prime_logement?: number | null
          prime_rendement?: number | null
          prime_risque?: number | null
          prime_transport?: number | null
          salaire_base?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "elements_salaire_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      employes: {
        Row: {
          adresse: string | null
          age: number | null
          age_retraite: number
          anciennete_annees: number | null
          anciennete_transporteur: string | null
          base_affectation: string | null
          chauffeur_id: string | null
          created_at: string
          date_depart_retraite: string | null
          date_derniere_visite_medicale: string | null
          date_embauche: string | null
          date_expiration_permis: string | null
          date_fin_contrat: string | null
          date_fin_essai: string | null
          date_naissance: string | null
          date_obtention_permis: string | null
          date_prochaine_visite: string | null
          departement: string | null
          diplome: string | null
          email: string | null
          exclu_tbm: boolean
          fonction: string | null
          genre: string | null
          groupe_sanguin: string | null
          id: string
          id_conducteur: string | null
          immatricule_cnss: string | null
          jours_restants_contrat: number | null
          jours_restants_visite: number | null
          lien_urgence: string | null
          lieu_naissance: string | null
          matricule: string | null
          nationalite: string | null
          nom: string
          nom_mere: string | null
          nom_pere: string | null
          nombre_enfants: number | null
          numero_permis: string | null
          organisme_visite_medicale: string | null
          personne_urgence: string | null
          photo_url: string | null
          poste: string
          prenom: string
          remarques: string | null
          responsable_id: string | null
          salaire_base: number | null
          service: string
          site: string | null
          situation_familiale: string | null
          societe: string | null
          statut: string
          statut_visite_medicale: string | null
          telephone: string | null
          telephone_urgence: string | null
          type_contrat: string
          type_permis: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          age?: number | null
          age_retraite?: number
          anciennete_annees?: number | null
          anciennete_transporteur?: string | null
          base_affectation?: string | null
          chauffeur_id?: string | null
          created_at?: string
          date_depart_retraite?: string | null
          date_derniere_visite_medicale?: string | null
          date_embauche?: string | null
          date_expiration_permis?: string | null
          date_fin_contrat?: string | null
          date_fin_essai?: string | null
          date_naissance?: string | null
          date_obtention_permis?: string | null
          date_prochaine_visite?: string | null
          departement?: string | null
          diplome?: string | null
          email?: string | null
          exclu_tbm?: boolean
          fonction?: string | null
          genre?: string | null
          groupe_sanguin?: string | null
          id?: string
          id_conducteur?: string | null
          immatricule_cnss?: string | null
          jours_restants_contrat?: number | null
          jours_restants_visite?: number | null
          lien_urgence?: string | null
          lieu_naissance?: string | null
          matricule?: string | null
          nationalite?: string | null
          nom: string
          nom_mere?: string | null
          nom_pere?: string | null
          nombre_enfants?: number | null
          numero_permis?: string | null
          organisme_visite_medicale?: string | null
          personne_urgence?: string | null
          photo_url?: string | null
          poste: string
          prenom: string
          remarques?: string | null
          responsable_id?: string | null
          salaire_base?: number | null
          service: string
          site?: string | null
          situation_familiale?: string | null
          societe?: string | null
          statut?: string
          statut_visite_medicale?: string | null
          telephone?: string | null
          telephone_urgence?: string | null
          type_contrat?: string
          type_permis?: string[] | null
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          age?: number | null
          age_retraite?: number
          anciennete_annees?: number | null
          anciennete_transporteur?: string | null
          base_affectation?: string | null
          chauffeur_id?: string | null
          created_at?: string
          date_depart_retraite?: string | null
          date_derniere_visite_medicale?: string | null
          date_embauche?: string | null
          date_expiration_permis?: string | null
          date_fin_contrat?: string | null
          date_fin_essai?: string | null
          date_naissance?: string | null
          date_obtention_permis?: string | null
          date_prochaine_visite?: string | null
          departement?: string | null
          diplome?: string | null
          email?: string | null
          exclu_tbm?: boolean
          fonction?: string | null
          genre?: string | null
          groupe_sanguin?: string | null
          id?: string
          id_conducteur?: string | null
          immatricule_cnss?: string | null
          jours_restants_contrat?: number | null
          jours_restants_visite?: number | null
          lien_urgence?: string | null
          lieu_naissance?: string | null
          matricule?: string | null
          nationalite?: string | null
          nom?: string
          nom_mere?: string | null
          nom_pere?: string | null
          nombre_enfants?: number | null
          numero_permis?: string | null
          organisme_visite_medicale?: string | null
          personne_urgence?: string | null
          photo_url?: string | null
          poste?: string
          prenom?: string
          remarques?: string | null
          responsable_id?: string | null
          salaire_base?: number | null
          service?: string
          site?: string | null
          situation_familiale?: string | null
          societe?: string | null
          statut?: string
          statut_visite_medicale?: string | null
          telephone?: string | null
          telephone_urgence?: string | null
          type_contrat?: string
          type_permis?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "employes_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employes_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluations: {
        Row: {
          commentaires: string | null
          created_at: string | null
          date_evaluation: string
          employe_id: string
          evaluateur: string | null
          id: string
          note_globale: number | null
          objectifs_atteints: string | null
          objectifs_prochaine_periode: string | null
          performance: string | null
          periode: string
          points_amelioration: string | null
          points_forts: string | null
          statut: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          commentaires?: string | null
          created_at?: string | null
          date_evaluation: string
          employe_id: string
          evaluateur?: string | null
          id?: string
          note_globale?: number | null
          objectifs_atteints?: string | null
          objectifs_prochaine_periode?: string | null
          performance?: string | null
          periode: string
          points_amelioration?: string | null
          points_forts?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          commentaires?: string | null
          created_at?: string | null
          date_evaluation?: string
          employe_id?: string
          evaluateur?: string | null
          id?: string
          note_globale?: number | null
          objectifs_atteints?: string | null
          objectifs_prochaine_periode?: string | null
          performance?: string | null
          periode?: string
          points_amelioration?: string | null
          points_forts?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluations_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      facture_lignes: {
        Row: {
          created_at: string
          description: string
          facture_id: string | null
          id: string
          prix_unitaire: number
          quantite: number
          total: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          facture_id?: string | null
          id?: string
          prix_unitaire?: number
          quantite?: number
          total?: number
        }
        Update: {
          created_at?: string
          description?: string
          facture_id?: string | null
          id?: string
          prix_unitaire?: number
          quantite?: number
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "facture_lignes_facture_id_fkey"
            columns: ["facture_id"]
            isOneToOne: false
            referencedRelation: "factures"
            referencedColumns: ["id"]
          },
        ]
      }
      factures: {
        Row: {
          chauffeur: string | null
          chiffre_affaire_associe: number | null
          client_contact: string | null
          client_email: string | null
          client_id: string | null
          client_nom: string
          client_societe: string | null
          created_at: string
          date_echeance: string
          date_emission: string
          id: string
          mission_numero: string | null
          montant_ht: number
          montant_ttc: number
          montant_tva: number
          numero: string
          observations: string | null
          statut: string
          type_transport: string | null
          updated_at: string
          vehicule: string | null
        }
        ComputedFields: never
        Insert: {
          chauffeur?: string | null
          chiffre_affaire_associe?: number | null
          client_contact?: string | null
          client_email?: string | null
          client_id?: string | null
          client_nom: string
          client_societe?: string | null
          created_at?: string
          date_echeance: string
          date_emission: string
          id?: string
          mission_numero?: string | null
          montant_ht?: number
          montant_ttc?: number
          montant_tva?: number
          numero: string
          observations?: string | null
          statut?: string
          type_transport?: string | null
          updated_at?: string
          vehicule?: string | null
        }
        Update: {
          chauffeur?: string | null
          chiffre_affaire_associe?: number | null
          client_contact?: string | null
          client_email?: string | null
          client_id?: string | null
          client_nom?: string
          client_societe?: string | null
          created_at?: string
          date_echeance?: string
          date_emission?: string
          id?: string
          mission_numero?: string | null
          montant_ht?: number
          montant_ttc?: number
          montant_tva?: number
          numero?: string
          observations?: string | null
          statut?: string
          type_transport?: string | null
          updated_at?: string
          vehicule?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "factures_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      fiches_compagnonnage: {
        Row: {
          chauffeur_id: string
          commentaire: string | null
          created_at: string | null
          date_echeance: string | null
          date_formation: string
          formateur_nom: string | null
          id: string
          statut: string | null
          theme: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          commentaire?: string | null
          created_at?: string | null
          date_echeance?: string | null
          date_formation: string
          formateur_nom?: string | null
          id?: string
          statut?: string | null
          theme?: string | null
          updated_at?: string | null
        }
        Update: {
          chauffeur_id?: string
          commentaire?: string | null
          created_at?: string | null
          date_echeance?: string | null
          date_formation?: string
          formateur_nom?: string | null
          id?: string
          statut?: string | null
          theme?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fiches_compagnonnage_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      fiches_evaluation: {
        Row: {
          chauffeur_id: string
          commentaire: string | null
          created_at: string
          created_by: string | null
          date_fiche: string
          fichier_nom: string | null
          fichier_url: string | null
          formateur_nom: string | null
          id: string
          note_initiale: number | null
          note_obtenue: number | null
          type_fiche: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_fiche?: string
          fichier_nom?: string | null
          fichier_url?: string | null
          formateur_nom?: string | null
          id?: string
          note_initiale?: number | null
          note_obtenue?: number | null
          type_fiche: string
          updated_at?: string
        }
        Update: {
          chauffeur_id?: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_fiche?: string
          fichier_nom?: string | null
          fichier_url?: string | null
          formateur_nom?: string | null
          id?: string
          note_initiale?: number | null
          note_obtenue?: number | null
          type_fiche?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fiches_evaluation_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      formations: {
        Row: {
          chauffeur_id: string
          commentaire: string | null
          created_at: string
          date_formation: string
          date_recyclage: string | null
          formateur_nom: string | null
          id: string
          note_obtenue: number | null
          signature_chauffeur: string | null
          signature_formateur: string | null
          statut: string
          theme_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          commentaire?: string | null
          created_at?: string
          date_formation: string
          date_recyclage?: string | null
          formateur_nom?: string | null
          id?: string
          note_obtenue?: number | null
          signature_chauffeur?: string | null
          signature_formateur?: string | null
          statut?: string
          theme_id: string
          updated_at?: string
        }
        Update: {
          chauffeur_id?: string
          commentaire?: string | null
          created_at?: string
          date_formation?: string
          date_recyclage?: string | null
          formateur_nom?: string | null
          id?: string
          note_obtenue?: number | null
          signature_chauffeur?: string | null
          signature_formateur?: string | null
          statut?: string
          theme_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "formations_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "formations_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "themes_formation"
            referencedColumns: ["id"]
          },
        ]
      }
      formations_employes: {
        Row: {
          certificat_url: string | null
          created_at: string
          date_debut: string
          date_expiration: string | null
          date_fin: string | null
          employe_id: string
          id: string
          nom_formation: string
          obligatoire: boolean | null
          organisme: string | null
          remarques: string | null
          statut: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          certificat_url?: string | null
          created_at?: string
          date_debut: string
          date_expiration?: string | null
          date_fin?: string | null
          employe_id: string
          id?: string
          nom_formation: string
          obligatoire?: boolean | null
          organisme?: string | null
          remarques?: string | null
          statut?: string
          updated_at?: string
        }
        Update: {
          certificat_url?: string | null
          created_at?: string
          date_debut?: string
          date_expiration?: string | null
          date_fin?: string | null
          employe_id?: string
          id?: string
          nom_formation?: string
          obligatoire?: boolean | null
          organisme?: string | null
          remarques?: string | null
          statut?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "formations_employes_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      formations_matrice: {
        Row: {
          annee: number
          categorie: string
          completed: boolean
          created_at: string
          date_completion: string | null
          id: string
          module_nom: string
          person_id: string
          person_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee?: number
          categorie: string
          completed?: boolean
          created_at?: string
          date_completion?: string | null
          id?: string
          module_nom: string
          person_id: string
          person_type: string
          updated_at?: string
        }
        Update: {
          annee?: number
          categorie?: string
          completed?: boolean
          created_at?: string
          date_completion?: string | null
          id?: string
          module_nom?: string
          person_id?: string
          person_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      formations_matrice_modules: {
        Row: {
          actif: boolean
          annee: number
          categorie: string
          created_at: string
          id: string
          module_nom: string
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          annee: number
          categorie: string
          created_at?: string
          id?: string
          module_nom: string
          position?: number
          updated_at?: string
        }
        Update: {
          actif?: boolean
          annee?: number
          categorie?: string
          created_at?: string
          id?: string
          module_nom?: string
          position?: number
          updated_at?: string
        }
        Relationships: []
      }
      gmao_alertes: {
        Row: {
          contrat_id: string | null
          created_at: string
          date_echeance: string | null
          equipement_id: string | null
          id: string
          message: string | null
          niveau: string
          ot_id: string | null
          piece_id: string | null
          plan_id: string | null
          titre: string
          traitee: boolean
          type_alerte: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contrat_id?: string | null
          created_at?: string
          date_echeance?: string | null
          equipement_id?: string | null
          id?: string
          message?: string | null
          niveau?: string
          ot_id?: string | null
          piece_id?: string | null
          plan_id?: string | null
          titre: string
          traitee?: boolean
          type_alerte: string
          updated_at?: string
        }
        Update: {
          contrat_id?: string | null
          created_at?: string
          date_echeance?: string | null
          equipement_id?: string | null
          id?: string
          message?: string | null
          niveau?: string
          ot_id?: string | null
          piece_id?: string | null
          plan_id?: string | null
          titre?: string
          traitee?: boolean
          type_alerte?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_alertes_contrat_id_fkey"
            columns: ["contrat_id"]
            isOneToOne: false
            referencedRelation: "gmao_contrats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_alertes_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_alertes_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_alertes_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "gmao_pieces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_alertes_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "gmao_plans_maintenance"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_categories_equipement: {
        Row: {
          actif: boolean
          created_at: string
          description: string | null
          id: string
          libelle: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          created_at?: string
          description?: string | null
          id?: string
          libelle: string
          updated_at?: string
        }
        Update: {
          actif?: boolean
          created_at?: string
          description?: string | null
          id?: string
          libelle?: string
          updated_at?: string
        }
        Relationships: []
      }
      gmao_checklist_items: {
        Row: {
          checklist_id: string
          created_at: string
          id: string
          libelle: string
          obligatoire: boolean
          ordre: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist_id: string
          created_at?: string
          id?: string
          libelle: string
          obligatoire?: boolean
          ordre?: number
          updated_at?: string
        }
        Update: {
          checklist_id?: string
          created_at?: string
          id?: string
          libelle?: string
          obligatoire?: boolean
          ordre?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_checklist_items_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "gmao_checklists"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_checklists: {
        Row: {
          actif: boolean
          categorie_id: string | null
          created_at: string
          description: string | null
          id: string
          libelle: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          categorie_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          libelle: string
          updated_at?: string
        }
        Update: {
          actif?: boolean
          categorie_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          libelle?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_checklists_categorie_id_fkey"
            columns: ["categorie_id"]
            isOneToOne: false
            referencedRelation: "gmao_categories_equipement"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_contrats: {
        Row: {
          alerte_avant_jours: number | null
          created_at: string
          date_debut: string | null
          date_fin: string | null
          document_url: string | null
          equipement_id: string | null
          fournisseur_id: string | null
          id: string
          montant: number | null
          objet: string
          reference: string | null
          statut: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alerte_avant_jours?: number | null
          created_at?: string
          date_debut?: string | null
          date_fin?: string | null
          document_url?: string | null
          equipement_id?: string | null
          fournisseur_id?: string | null
          id?: string
          montant?: number | null
          objet: string
          reference?: string | null
          statut?: string
          updated_at?: string
        }
        Update: {
          alerte_avant_jours?: number | null
          created_at?: string
          date_debut?: string | null
          date_fin?: string | null
          document_url?: string | null
          equipement_id?: string | null
          fournisseur_id?: string | null
          id?: string
          montant?: number | null
          objet?: string
          reference?: string | null
          statut?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_contrats_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_contrats_fournisseur_id_fkey"
            columns: ["fournisseur_id"]
            isOneToOne: false
            referencedRelation: "gmao_fournisseurs"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_demandes_intervention: {
        Row: {
          commentaire_validation: string | null
          cout_autres: number | null
          cout_main_oeuvre: number | null
          cout_prestation: number | null
          created_at: string
          date_debut: string | null
          date_demande: string
          date_fin: string | null
          date_planifiee: string | null
          date_traitement: string | null
          demandeur_id: string | null
          demandeur_nom: string | null
          description: string | null
          diagnostic: string | null
          equipement_id: string | null
          heures_main_oeuvre: number | null
          id: string
          motif_rejet: string | null
          numero: string | null
          pieces_prevues: Json | null
          priorite: string
          source_nc_id: string | null
          statut: string
          statut_souhaite: string | null
          symptomes: string | null
          technicien: string | null
          titre: string
          traite_par_nom: string | null
          travaux_realises: string | null
          type_maintenance: string | null
          updated_at: string
          vehicule_id: string | null
        }
        ComputedFields: never
        Insert: {
          commentaire_validation?: string | null
          cout_autres?: number | null
          cout_main_oeuvre?: number | null
          cout_prestation?: number | null
          created_at?: string
          date_debut?: string | null
          date_demande?: string
          date_fin?: string | null
          date_planifiee?: string | null
          date_traitement?: string | null
          demandeur_id?: string | null
          demandeur_nom?: string | null
          description?: string | null
          diagnostic?: string | null
          equipement_id?: string | null
          heures_main_oeuvre?: number | null
          id?: string
          motif_rejet?: string | null
          numero?: string | null
          pieces_prevues?: Json | null
          priorite?: string
          source_nc_id?: string | null
          statut?: string
          statut_souhaite?: string | null
          symptomes?: string | null
          technicien?: string | null
          titre: string
          traite_par_nom?: string | null
          travaux_realises?: string | null
          type_maintenance?: string | null
          updated_at?: string
          vehicule_id?: string | null
        }
        Update: {
          commentaire_validation?: string | null
          cout_autres?: number | null
          cout_main_oeuvre?: number | null
          cout_prestation?: number | null
          created_at?: string
          date_debut?: string | null
          date_demande?: string
          date_fin?: string | null
          date_planifiee?: string | null
          date_traitement?: string | null
          demandeur_id?: string | null
          demandeur_nom?: string | null
          description?: string | null
          diagnostic?: string | null
          equipement_id?: string | null
          heures_main_oeuvre?: number | null
          id?: string
          motif_rejet?: string | null
          numero?: string | null
          pieces_prevues?: Json | null
          priorite?: string
          source_nc_id?: string | null
          statut?: string
          statut_souhaite?: string | null
          symptomes?: string | null
          technicien?: string | null
          titre?: string
          traite_par_nom?: string | null
          travaux_realises?: string | null
          type_maintenance?: string | null
          updated_at?: string
          vehicule_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gmao_demandes_intervention_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_equipements: {
        Row: {
          actif: boolean
          categorie_id: string | null
          code: string
          compteur_heures: number | null
          compteur_km: number | null
          configuration: string | null
          created_at: string
          criticite: string
          date_mise_circulation: string | null
          date_mise_service: string | null
          departement: string | null
          designation: string
          id: string
          immatriculation: string | null
          marque: string | null
          modele: string | null
          numero_chassis: string | null
          numero_serie: string | null
          observations: string | null
          photo_url: string | null
          site: string | null
          statut: string
          type_equipement: string
          updated_at: string
          valeur_acquisition: number | null
          vehicule_id: string | null
          volume_litres: number | null
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          categorie_id?: string | null
          code: string
          compteur_heures?: number | null
          compteur_km?: number | null
          configuration?: string | null
          created_at?: string
          criticite?: string
          date_mise_circulation?: string | null
          date_mise_service?: string | null
          departement?: string | null
          designation: string
          id?: string
          immatriculation?: string | null
          marque?: string | null
          modele?: string | null
          numero_chassis?: string | null
          numero_serie?: string | null
          observations?: string | null
          photo_url?: string | null
          site?: string | null
          statut?: string
          type_equipement?: string
          updated_at?: string
          valeur_acquisition?: number | null
          vehicule_id?: string | null
          volume_litres?: number | null
        }
        Update: {
          actif?: boolean
          categorie_id?: string | null
          code?: string
          compteur_heures?: number | null
          compteur_km?: number | null
          configuration?: string | null
          created_at?: string
          criticite?: string
          date_mise_circulation?: string | null
          date_mise_service?: string | null
          departement?: string | null
          designation?: string
          id?: string
          immatriculation?: string | null
          marque?: string | null
          modele?: string | null
          numero_chassis?: string | null
          numero_serie?: string | null
          observations?: string | null
          photo_url?: string | null
          site?: string | null
          statut?: string
          type_equipement?: string
          updated_at?: string
          valeur_acquisition?: number | null
          vehicule_id?: string | null
          volume_litres?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gmao_equipements_categorie_id_fkey"
            columns: ["categorie_id"]
            isOneToOne: false
            referencedRelation: "gmao_categories_equipement"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_fournisseurs: {
        Row: {
          actif: boolean
          adresse: string | null
          contact_nom: string | null
          created_at: string
          email: string | null
          id: string
          nom: string
          notes: string | null
          specialites: string[] | null
          telephone: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          adresse?: string | null
          contact_nom?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom: string
          notes?: string | null
          specialites?: string[] | null
          telephone?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          actif?: boolean
          adresse?: string | null
          contact_nom?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nom?: string
          notes?: string | null
          specialites?: string[] | null
          telephone?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      gmao_historique_equipement: {
        Row: {
          ancien_statut: string | null
          created_at: string
          date_evenement: string
          description: string | null
          equipement_id: string
          id: string
          nouveau_statut: string | null
          type_evenement: string
          utilisateur_nom: string | null
        }
        ComputedFields: never
        Insert: {
          ancien_statut?: string | null
          created_at?: string
          date_evenement?: string
          description?: string | null
          equipement_id: string
          id?: string
          nouveau_statut?: string | null
          type_evenement: string
          utilisateur_nom?: string | null
        }
        Update: {
          ancien_statut?: string | null
          created_at?: string
          date_evenement?: string
          description?: string | null
          equipement_id?: string
          id?: string
          nouveau_statut?: string | null
          type_evenement?: string
          utilisateur_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gmao_historique_equipement_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_mouvements_stock: {
        Row: {
          created_at: string
          date_mouvement: string
          id: string
          motif: string | null
          ot_id: string | null
          piece_id: string
          quantite: number
          type_mouvement: string
          utilisateur_nom: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_mouvement?: string
          id?: string
          motif?: string | null
          ot_id?: string | null
          piece_id: string
          quantite: number
          type_mouvement: string
          utilisateur_nom?: string | null
        }
        Update: {
          created_at?: string
          date_mouvement?: string
          id?: string
          motif?: string | null
          ot_id?: string | null
          piece_id?: string
          quantite?: number
          type_mouvement?: string
          utilisateur_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gmao_mouvements_stock_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_mouvements_stock_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "gmao_pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_ordres_travail: {
        Row: {
          checklist_id: string | null
          cloture: boolean
          cloture_par: string | null
          cout_autres: number
          cout_main_oeuvre: number
          cout_pieces: number
          cout_prestation: number
          cout_total: number
          created_at: string
          date_cloture: string | null
          date_debut: string | null
          date_fin: string | null
          date_planifiee: string | null
          demande_id: string | null
          description: string | null
          diagnostic: string | null
          duree_immobilisation_heures: number | null
          equipement_id: string | null
          fournisseur_id: string | null
          id: string
          numero: string | null
          plan_id: string | null
          priorite: string
          statut: string
          titre: string
          travaux_realises: string | null
          type_maintenance: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist_id?: string | null
          cloture?: boolean
          cloture_par?: string | null
          cout_autres?: number
          cout_main_oeuvre?: number
          cout_pieces?: number
          cout_prestation?: number
          cout_total?: number
          created_at?: string
          date_cloture?: string | null
          date_debut?: string | null
          date_fin?: string | null
          date_planifiee?: string | null
          demande_id?: string | null
          description?: string | null
          diagnostic?: string | null
          duree_immobilisation_heures?: number | null
          equipement_id?: string | null
          fournisseur_id?: string | null
          id?: string
          numero?: string | null
          plan_id?: string | null
          priorite?: string
          statut?: string
          titre: string
          travaux_realises?: string | null
          type_maintenance?: string
          updated_at?: string
        }
        Update: {
          checklist_id?: string | null
          cloture?: boolean
          cloture_par?: string | null
          cout_autres?: number
          cout_main_oeuvre?: number
          cout_pieces?: number
          cout_prestation?: number
          cout_total?: number
          created_at?: string
          date_cloture?: string | null
          date_debut?: string | null
          date_fin?: string | null
          date_planifiee?: string | null
          demande_id?: string | null
          description?: string | null
          diagnostic?: string | null
          duree_immobilisation_heures?: number | null
          equipement_id?: string | null
          fournisseur_id?: string | null
          id?: string
          numero?: string | null
          plan_id?: string | null
          priorite?: string
          statut?: string
          titre?: string
          travaux_realises?: string | null
          type_maintenance?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_ordres_travail_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "gmao_checklists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ordres_travail_demande_id_fkey"
            columns: ["demande_id"]
            isOneToOne: false
            referencedRelation: "gmao_demandes_intervention"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ordres_travail_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ordres_travail_fournisseur_id_fkey"
            columns: ["fournisseur_id"]
            isOneToOne: false
            referencedRelation: "gmao_fournisseurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ordres_travail_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "gmao_plans_maintenance"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_ot_checklist_resultats: {
        Row: {
          commentaire: string | null
          created_at: string
          id: string
          item_id: string | null
          libelle: string
          ot_id: string
          photo_url: string | null
          resultat: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          created_at?: string
          id?: string
          item_id?: string | null
          libelle: string
          ot_id: string
          photo_url?: string | null
          resultat?: string
          updated_at?: string
        }
        Update: {
          commentaire?: string | null
          created_at?: string
          id?: string
          item_id?: string | null
          libelle?: string
          ot_id?: string
          photo_url?: string | null
          resultat?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_ot_checklist_resultats_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "gmao_checklist_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ot_checklist_resultats_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_ot_pieces: {
        Row: {
          created_at: string
          id: string
          montant: number
          ot_id: string
          piece_id: string
          prix_unitaire: number
          quantite: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          montant?: number
          ot_id: string
          piece_id: string
          prix_unitaire?: number
          quantite?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          montant?: number
          ot_id?: string
          piece_id?: string
          prix_unitaire?: number
          quantite?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_ot_pieces_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ot_pieces_piece_id_fkey"
            columns: ["piece_id"]
            isOneToOne: false
            referencedRelation: "gmao_pieces"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_ot_taches: {
        Row: {
          commentaire: string | null
          created_at: string
          fait: boolean
          id: string
          libelle: string
          ordre: number
          ot_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          created_at?: string
          fait?: boolean
          id?: string
          libelle: string
          ordre?: number
          ot_id: string
          updated_at?: string
        }
        Update: {
          commentaire?: string | null
          created_at?: string
          fait?: boolean
          id?: string
          libelle?: string
          ordre?: number
          ot_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_ot_taches_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_ot_techniciens: {
        Row: {
          created_at: string
          heures: number
          id: string
          ot_id: string
          role: string | null
          technicien_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          heures?: number
          id?: string
          ot_id: string
          role?: string | null
          technicien_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          heures?: number
          id?: string
          ot_id?: string
          role?: string | null
          technicien_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_ot_techniciens_ot_id_fkey"
            columns: ["ot_id"]
            isOneToOne: false
            referencedRelation: "gmao_ordres_travail"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_ot_techniciens_technicien_id_fkey"
            columns: ["technicien_id"]
            isOneToOne: false
            referencedRelation: "gmao_techniciens"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_pieces: {
        Row: {
          actif: boolean
          categorie: string | null
          created_at: string
          designation: string
          emplacement: string | null
          fournisseur_id: string | null
          id: string
          marque: string | null
          prix_unitaire: number
          quantite_stock: number
          reference: string
          seuil_mini: number
          unite: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          categorie?: string | null
          created_at?: string
          designation: string
          emplacement?: string | null
          fournisseur_id?: string | null
          id?: string
          marque?: string | null
          prix_unitaire?: number
          quantite_stock?: number
          reference: string
          seuil_mini?: number
          unite?: string | null
          updated_at?: string
        }
        Update: {
          actif?: boolean
          categorie?: string | null
          created_at?: string
          designation?: string
          emplacement?: string | null
          fournisseur_id?: string | null
          id?: string
          marque?: string | null
          prix_unitaire?: number
          quantite_stock?: number
          reference?: string
          seuil_mini?: number
          unite?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_pieces_fournisseur_id_fkey"
            columns: ["fournisseur_id"]
            isOneToOne: false
            referencedRelation: "gmao_fournisseurs"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_pieces_jointes: {
        Row: {
          created_at: string
          entite: string
          entite_id: string
          id: string
          nom: string
          taille: number | null
          type_fichier: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entite: string
          entite_id: string
          id?: string
          nom: string
          taille?: number | null
          type_fichier?: string | null
          url: string
        }
        Update: {
          created_at?: string
          entite?: string
          entite_id?: string
          id?: string
          nom?: string
          taille?: number | null
          type_fichier?: string | null
          url?: string
        }
        Relationships: []
      }
      gmao_plans_maintenance: {
        Row: {
          actif: boolean
          alerte_avant_jours: number | null
          categorie_id: string | null
          checklist_id: string | null
          cout_estime: number | null
          created_at: string
          dernier_compteur_heures: number | null
          dernier_compteur_km: number | null
          derniere_execution: string | null
          description: string | null
          duree_estimee_heures: number | null
          equipement_id: string | null
          id: string
          libelle: string
          periodicite_heures: number | null
          periodicite_jours: number | null
          periodicite_km: number | null
          prochain_km: number | null
          prochaine_echeance: string | null
          prochaines_heures: number | null
          type_declencheur: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          alerte_avant_jours?: number | null
          categorie_id?: string | null
          checklist_id?: string | null
          cout_estime?: number | null
          created_at?: string
          dernier_compteur_heures?: number | null
          dernier_compteur_km?: number | null
          derniere_execution?: string | null
          description?: string | null
          duree_estimee_heures?: number | null
          equipement_id?: string | null
          id?: string
          libelle: string
          periodicite_heures?: number | null
          periodicite_jours?: number | null
          periodicite_km?: number | null
          prochain_km?: number | null
          prochaine_echeance?: string | null
          prochaines_heures?: number | null
          type_declencheur?: string
          updated_at?: string
        }
        Update: {
          actif?: boolean
          alerte_avant_jours?: number | null
          categorie_id?: string | null
          checklist_id?: string | null
          cout_estime?: number | null
          created_at?: string
          dernier_compteur_heures?: number | null
          dernier_compteur_km?: number | null
          derniere_execution?: string | null
          description?: string | null
          duree_estimee_heures?: number | null
          equipement_id?: string | null
          id?: string
          libelle?: string
          periodicite_heures?: number | null
          periodicite_jours?: number | null
          periodicite_km?: number | null
          prochain_km?: number | null
          prochaine_echeance?: string | null
          prochaines_heures?: number | null
          type_declencheur?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmao_plans_maintenance_categorie_id_fkey"
            columns: ["categorie_id"]
            isOneToOne: false
            referencedRelation: "gmao_categories_equipement"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_plans_maintenance_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "gmao_checklists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gmao_plans_maintenance_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
        ]
      }
      gmao_techniciens: {
        Row: {
          actif: boolean
          cout_horaire: number | null
          created_at: string
          disponible: boolean
          email: string | null
          employe_id: string | null
          id: string
          nom: string
          prenom: string | null
          specialites: string[] | null
          telephone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          cout_horaire?: number | null
          created_at?: string
          disponible?: boolean
          email?: string | null
          employe_id?: string | null
          id?: string
          nom: string
          prenom?: string | null
          specialites?: string[] | null
          telephone?: string | null
          updated_at?: string
        }
        Update: {
          actif?: boolean
          cout_horaire?: number | null
          created_at?: string
          disponible?: boolean
          email?: string | null
          employe_id?: string | null
          id?: string
          nom?: string
          prenom?: string | null
          specialites?: string[] | null
          telephone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      heures_supplementaires: {
        Row: {
          approuve_par: string | null
          created_at: string | null
          date_hs: string
          employe_id: string
          id: string
          montant: number | null
          motif: string | null
          nombre_heures: number
          statut: string | null
          taux_majoration: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approuve_par?: string | null
          created_at?: string | null
          date_hs: string
          employe_id: string
          id?: string
          montant?: number | null
          motif?: string | null
          nombre_heures: number
          statut?: string | null
          taux_majoration?: number | null
          updated_at?: string | null
        }
        Update: {
          approuve_par?: string | null
          created_at?: string | null
          date_hs?: string
          employe_id?: string
          id?: string
          montant?: number | null
          motif?: string | null
          nombre_heures?: number
          statut?: string | null
          taux_majoration?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "heures_supplementaires_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      historique_rh: {
        Row: {
          ancien_poste: string | null
          ancien_service: string | null
          created_at: string
          date_evenement: string
          description: string
          employe_id: string
          id: string
          nouveau_poste: string | null
          nouveau_service: string | null
          saisi_par: string | null
          type_evenement: string
        }
        ComputedFields: never
        Insert: {
          ancien_poste?: string | null
          ancien_service?: string | null
          created_at?: string
          date_evenement?: string
          description: string
          employe_id: string
          id?: string
          nouveau_poste?: string | null
          nouveau_service?: string | null
          saisi_par?: string | null
          type_evenement: string
        }
        Update: {
          ancien_poste?: string | null
          ancien_service?: string | null
          created_at?: string
          date_evenement?: string
          description?: string
          employe_id?: string
          id?: string
          nouveau_poste?: string | null
          nouveau_service?: string | null
          saisi_par?: string | null
          type_evenement?: string
        }
        Relationships: [
          {
            foreignKeyName: "historique_rh_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      hseq_audit_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string
          entity_type: string
          id: string
          ip_address: unknown
          user_agent: string | null
          user_id: string | null
          user_nom: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id: string
          entity_type: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
          user_nom?: string | null
          user_role?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
          user_nom?: string | null
          user_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hseq_audit_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      inspections_travail: {
        Row: {
          actions_correctives: string | null
          created_at: string | null
          date_inspection: string
          date_limite_correction: string | null
          id: string
          inspecteur_nom: string | null
          non_conformites: string | null
          objet: string | null
          observations: string | null
          pv_url: string | null
          statut: string | null
          type_inspection: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actions_correctives?: string | null
          created_at?: string | null
          date_inspection: string
          date_limite_correction?: string | null
          id?: string
          inspecteur_nom?: string | null
          non_conformites?: string | null
          objet?: string | null
          observations?: string | null
          pv_url?: string | null
          statut?: string | null
          type_inspection?: string | null
          updated_at?: string | null
        }
        Update: {
          actions_correctives?: string | null
          created_at?: string | null
          date_inspection?: string
          date_limite_correction?: string | null
          id?: string
          inspecteur_nom?: string | null
          non_conformites?: string | null
          objet?: string | null
          observations?: string | null
          pv_url?: string | null
          statut?: string | null
          type_inspection?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      jours_feries: {
        Row: {
          created_at: string | null
          date_ferie: string
          description: string | null
          id: string
          nom: string
          recurrent: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_ferie: string
          description?: string | null
          id?: string
          nom: string
          recurrent?: boolean | null
        }
        Update: {
          created_at?: string | null
          date_ferie?: string
          description?: string | null
          id?: string
          nom?: string
          recurrent?: boolean | null
        }
        Relationships: []
      }
      login_attempts: {
        Row: {
          created_at: string
          email: string
          error_message: string | null
          id: string
          ip_address: unknown
          success: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          error_message?: string | null
          id?: string
          ip_address?: unknown
          success?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          error_message?: string | null
          id?: string
          ip_address?: unknown
          success?: boolean
        }
        Relationships: []
      }
      maintenance_vehicules: {
        Row: {
          cout: number | null
          created_at: string
          date_maintenance: string
          description: string | null
          garage: string | null
          id: string
          kilometrage_maintenance: number | null
          pieces_changees: string[] | null
          prochaine_maintenance_prevue: string | null
          type_maintenance: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          cout?: number | null
          created_at?: string
          date_maintenance: string
          description?: string | null
          garage?: string | null
          id?: string
          kilometrage_maintenance?: number | null
          pieces_changees?: string[] | null
          prochaine_maintenance_prevue?: string | null
          type_maintenance: string
          vehicule_id: string
        }
        Update: {
          cout?: number | null
          created_at?: string
          date_maintenance?: string
          description?: string | null
          garage?: string | null
          id?: string
          kilometrage_maintenance?: number | null
          pieces_changees?: string[] | null
          prochaine_maintenance_prevue?: string | null
          type_maintenance?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_vehicules_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      message_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          message_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          message_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          message_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_read_receipts: {
        Row: {
          id: string
          message_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          message_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_read_receipts_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_read_receipts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string | null
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      missions: {
        Row: {
          chauffeur_id: string
          created_at: string
          created_by: string | null
          facturation_date: string | null
          facturation_statut: string
          id: string
          numero: string
          numeros_bl_manuels: string[] | null
          observations: string | null
          site_arrivee: string
          site_depart: string
          statut: string
          type_transport: string
          unite_mesure: string | null
          updated_at: string
          vehicule_id: string
          volume_poids: number | null
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          created_at?: string
          created_by?: string | null
          facturation_date?: string | null
          facturation_statut?: string
          id?: string
          numero: string
          numeros_bl_manuels?: string[] | null
          observations?: string | null
          site_arrivee: string
          site_depart: string
          statut?: string
          type_transport: string
          unite_mesure?: string | null
          updated_at?: string
          vehicule_id: string
          volume_poids?: number | null
        }
        Update: {
          chauffeur_id?: string
          created_at?: string
          created_by?: string | null
          facturation_date?: string | null
          facturation_statut?: string
          id?: string
          numero?: string
          numeros_bl_manuels?: string[] | null
          observations?: string | null
          site_arrivee?: string
          site_depart?: string
          statut?: string
          type_transport?: string
          unite_mesure?: string | null
          updated_at?: string
          vehicule_id?: string
          volume_poids?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "missions_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "missions_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      missions_historique: {
        Row: {
          action: string
          ancien_statut: string | null
          created_at: string
          details: string | null
          id: string
          mission_id: string
          nouveau_statut: string | null
          utilisateur_nom: string | null
          utilisateur_role: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          ancien_statut?: string | null
          created_at?: string
          details?: string | null
          id?: string
          mission_id: string
          nouveau_statut?: string | null
          utilisateur_nom?: string | null
          utilisateur_role?: string | null
        }
        Update: {
          action?: string
          ancien_statut?: string | null
          created_at?: string
          details?: string | null
          id?: string
          mission_id?: string
          nouveau_statut?: string | null
          utilisateur_nom?: string | null
          utilisateur_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "missions_historique_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      non_conformites: {
        Row: {
          action_corrective: string | null
          action_preventive: string | null
          categorie: string | null
          chauffeur_id: string | null
          created_at: string
          created_by: string | null
          date_detection: string
          date_echeance: string | null
          date_resolution: string | null
          description: string
          documents: Json | null
          id: string
          numero: string
          photos: Json | null
          responsable_id: string | null
          safe_to_load_id: string | null
          service_responsable: string | null
          statut: string
          type_nc: string
          updated_at: string
          vehicule_id: string | null
          verification: string | null
        }
        ComputedFields: never
        Insert: {
          action_corrective?: string | null
          action_preventive?: string | null
          categorie?: string | null
          chauffeur_id?: string | null
          created_at?: string
          created_by?: string | null
          date_detection?: string
          date_echeance?: string | null
          date_resolution?: string | null
          description: string
          documents?: Json | null
          id?: string
          numero: string
          photos?: Json | null
          responsable_id?: string | null
          safe_to_load_id?: string | null
          service_responsable?: string | null
          statut?: string
          type_nc: string
          updated_at?: string
          vehicule_id?: string | null
          verification?: string | null
        }
        Update: {
          action_corrective?: string | null
          action_preventive?: string | null
          categorie?: string | null
          chauffeur_id?: string | null
          created_at?: string
          created_by?: string | null
          date_detection?: string
          date_echeance?: string | null
          date_resolution?: string | null
          description?: string
          documents?: Json | null
          id?: string
          numero?: string
          photos?: Json | null
          responsable_id?: string | null
          safe_to_load_id?: string | null
          service_responsable?: string | null
          statut?: string
          type_nc?: string
          updated_at?: string
          vehicule_id?: string | null
          verification?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "non_conformites_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "non_conformites_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "non_conformites_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "non_conformites_safe_to_load_id_fkey"
            columns: ["safe_to_load_id"]
            isOneToOne: false
            referencedRelation: "safe_to_load_controls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "non_conformites_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      non_conformites_historique: {
        Row: {
          action: string
          ancien_statut: string | null
          commentaire: string | null
          created_at: string
          id: string
          non_conformite_id: string
          nouveau_statut: string | null
          utilisateur_id: string | null
          utilisateur_nom: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          ancien_statut?: string | null
          commentaire?: string | null
          created_at?: string
          id?: string
          non_conformite_id: string
          nouveau_statut?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Update: {
          action?: string
          ancien_statut?: string | null
          commentaire?: string | null
          created_at?: string
          id?: string
          non_conformite_id?: string
          nouveau_statut?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "non_conformites_historique_non_conformite_id_fkey"
            columns: ["non_conformite_id"]
            isOneToOne: false
            referencedRelation: "non_conformites"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "non_conformites_historique_utilisateur_id_fkey"
            columns: ["utilisateur_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      notes_frais: {
        Row: {
          approuve_par: string | null
          categorie: string
          commentaires: string | null
          created_at: string | null
          date_approbation: string | null
          date_note: string
          date_remboursement: string | null
          description: string
          devise: string | null
          employe_id: string
          id: string
          justificatif_url: string | null
          montant: number
          statut: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approuve_par?: string | null
          categorie: string
          commentaires?: string | null
          created_at?: string | null
          date_approbation?: string | null
          date_note: string
          date_remboursement?: string | null
          description: string
          devise?: string | null
          employe_id: string
          id?: string
          justificatif_url?: string | null
          montant: number
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          approuve_par?: string | null
          categorie?: string
          commentaires?: string | null
          created_at?: string | null
          date_approbation?: string | null
          date_note?: string
          date_remboursement?: string | null
          description?: string
          devise?: string | null
          employe_id?: string
          id?: string
          justificatif_url?: string | null
          montant?: number
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notes_frais_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      obc_alertes: {
        Row: {
          chauffeur_id: string | null
          created_at: string
          id: string
          lu: boolean
          message: string
          niveau: string
          type_alerte: string
          violation_id: string | null
        }
        ComputedFields: never
        Insert: {
          chauffeur_id?: string | null
          created_at?: string
          id?: string
          lu?: boolean
          message: string
          niveau?: string
          type_alerte: string
          violation_id?: string | null
        }
        Update: {
          chauffeur_id?: string | null
          created_at?: string
          id?: string
          lu?: boolean
          message?: string
          niveau?: string
          type_alerte?: string
          violation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "obc_alertes_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obc_alertes_violation_id_fkey"
            columns: ["violation_id"]
            isOneToOne: false
            referencedRelation: "obc_violations"
            referencedColumns: ["id"]
          },
        ]
      }
      obc_chauffeur_points: {
        Row: {
          chauffeur_id: string
          points_actuels: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          points_actuels?: number
          updated_at?: string
        }
        Update: {
          chauffeur_id?: string
          points_actuels?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "obc_chauffeur_points_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: true
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      obc_config: {
        Row: {
          cle: string
          description: string | null
          id: string
          updated_at: string
          valeur: number
        }
        ComputedFields: never
        Insert: {
          cle: string
          description?: string | null
          id?: string
          updated_at?: string
          valeur: number
        }
        Update: {
          cle?: string
          description?: string | null
          id?: string
          updated_at?: string
          valeur?: number
        }
        Relationships: []
      }
      obc_points_historique: {
        Row: {
          chauffeur_id: string
          created_at: string
          created_by: string | null
          delta: number
          id: string
          motif: string | null
          points_apres: number
          points_avant: number
          violation_id: string | null
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          created_at?: string
          created_by?: string | null
          delta: number
          id?: string
          motif?: string | null
          points_apres: number
          points_avant: number
          violation_id?: string | null
        }
        Update: {
          chauffeur_id?: string
          created_at?: string
          created_by?: string | null
          delta?: number
          id?: string
          motif?: string | null
          points_apres?: number
          points_avant?: number
          violation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "obc_points_historique_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obc_points_historique_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obc_points_historique_violation_id_fkey"
            columns: ["violation_id"]
            isOneToOne: false
            referencedRelation: "obc_violations"
            referencedColumns: ["id"]
          },
        ]
      }
      obc_temps_conduite: {
        Row: {
          chauffeur_id: string
          commentaire: string | null
          created_at: string
          created_by: string | null
          date_jour: string
          distance_km: number
          id: string
          temps_conduite_h: number
          temps_continu_max_h: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_jour: string
          distance_km?: number
          id?: string
          temps_conduite_h?: number
          temps_continu_max_h?: number | null
          updated_at?: string
        }
        Update: {
          chauffeur_id?: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_jour?: string
          distance_km?: number
          id?: string
          temps_conduite_h?: number
          temps_continu_max_h?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "obc_temps_conduite_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obc_temps_conduite_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      obc_violations: {
        Row: {
          auto_generee: boolean
          chauffeur_id: string
          commentaire: string | null
          created_at: string
          created_by: string | null
          date_violation: string
          id: string
          mesures_prises: string | null
          points_retires: number
          preuve_url: string | null
          type_violation: Database["public"]["Enums"]["obc_violation_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_generee?: boolean
          chauffeur_id: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_violation?: string
          id?: string
          mesures_prises?: string | null
          points_retires?: number
          preuve_url?: string | null
          type_violation: Database["public"]["Enums"]["obc_violation_type"]
          updated_at?: string
        }
        Update: {
          auto_generee?: boolean
          chauffeur_id?: string
          commentaire?: string | null
          created_at?: string
          created_by?: string | null
          date_violation?: string
          id?: string
          mesures_prises?: string | null
          points_retires?: number
          preuve_url?: string | null
          type_violation?: Database["public"]["Enums"]["obc_violation_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "obc_violations_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "obc_violations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      objectifs: {
        Row: {
          avancement: number | null
          created_at: string
          date_debut: string | null
          date_echeance: string | null
          departement: string | null
          description: string | null
          employe_id: string | null
          id: string
          intitule: string
          kpi: string | null
          perimetre: string
          ponderation: number | null
          responsable_id: string | null
          service: string | null
          statut: string
          unite: string | null
          updated_at: string
          valeur_actuelle: number | null
          valeur_cible: number | null
        }
        ComputedFields: never
        Insert: {
          avancement?: number | null
          created_at?: string
          date_debut?: string | null
          date_echeance?: string | null
          departement?: string | null
          description?: string | null
          employe_id?: string | null
          id?: string
          intitule: string
          kpi?: string | null
          perimetre?: string
          ponderation?: number | null
          responsable_id?: string | null
          service?: string | null
          statut?: string
          unite?: string | null
          updated_at?: string
          valeur_actuelle?: number | null
          valeur_cible?: number | null
        }
        Update: {
          avancement?: number | null
          created_at?: string
          date_debut?: string | null
          date_echeance?: string | null
          departement?: string | null
          description?: string | null
          employe_id?: string | null
          id?: string
          intitule?: string
          kpi?: string | null
          perimetre?: string
          ponderation?: number | null
          responsable_id?: string | null
          service?: string | null
          statut?: string
          unite?: string | null
          updated_at?: string
          valeur_actuelle?: number | null
          valeur_cible?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "objectifs_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "objectifs_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      periodes_paie: {
        Row: {
          annee: number
          cloturee_par: string | null
          created_at: string | null
          date_cloture: string | null
          date_debut: string
          date_fin: string
          id: string
          mois: number
          statut: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          annee: number
          cloturee_par?: string | null
          created_at?: string | null
          date_cloture?: string | null
          date_debut: string
          date_fin: string
          id?: string
          mois: number
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          annee?: number
          cloturee_par?: string | null
          created_at?: string | null
          date_cloture?: string | null
          date_debut?: string
          date_fin?: string
          id?: string
          mois?: number
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pointages: {
        Row: {
          created_at: string | null
          date_pointage: string
          employe_id: string
          heure_arrivee: string | null
          heure_depart: string | null
          heures_travaillees: number | null
          id: string
          motif_absence: string | null
          retard_minutes: number | null
          statut: string | null
          updated_at: string | null
          valide_par: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_pointage: string
          employe_id: string
          heure_arrivee?: string | null
          heure_depart?: string | null
          heures_travaillees?: number | null
          id?: string
          motif_absence?: string | null
          retard_minutes?: number | null
          statut?: string | null
          updated_at?: string | null
          valide_par?: string | null
        }
        Update: {
          created_at?: string | null
          date_pointage?: string
          employe_id?: string
          heure_arrivee?: string | null
          heure_depart?: string | null
          heures_travaillees?: number | null
          id?: string
          motif_absence?: string | null
          retard_minutes?: number | null
          statut?: string | null
          updated_at?: string | null
          valide_par?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pointages_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      prets: {
        Row: {
          approuve_par: string | null
          created_at: string | null
          date_debut: string
          date_fin: string | null
          echeances_payees: number | null
          employe_id: string
          id: string
          montant_mensualite: number
          montant_total: number
          motif: string | null
          nombre_echeances: number
          solde_restant: number | null
          statut: string | null
          taux_interet: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approuve_par?: string | null
          created_at?: string | null
          date_debut: string
          date_fin?: string | null
          echeances_payees?: number | null
          employe_id: string
          id?: string
          montant_mensualite: number
          montant_total: number
          motif?: string | null
          nombre_echeances: number
          solde_restant?: number | null
          statut?: string | null
          taux_interet?: number | null
          updated_at?: string | null
        }
        Update: {
          approuve_par?: string | null
          created_at?: string | null
          date_debut?: string
          date_fin?: string | null
          echeances_payees?: number | null
          employe_id?: string
          id?: string
          montant_mensualite?: number
          montant_total?: number
          motif?: string | null
          nombre_echeances?: number
          solde_restant?: number | null
          statut?: string | null
          taux_interet?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prets_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      rapports_services: {
        Row: {
          cout: number | null
          created_at: string
          date_rapport: string
          duree_intervention: string | null
          id: string
          observations: string | null
          service: string
          statut: string
          technicien_nom: string | null
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          cout?: number | null
          created_at?: string
          date_rapport?: string
          duree_intervention?: string | null
          id?: string
          observations?: string | null
          service: string
          statut: string
          technicien_nom?: string | null
          vehicule_id: string
        }
        Update: {
          cout?: number | null
          created_at?: string
          date_rapport?: string
          duree_intervention?: string | null
          id?: string
          observations?: string | null
          service?: string
          statut?: string
          technicien_nom?: string | null
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rapports_services_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      reclamations: {
        Row: {
          created_at: string | null
          date_resolution: string | null
          description: string
          employe_id: string
          id: string
          objet: string
          priorite: string | null
          resolution: string | null
          statut: string | null
          traite_par: string | null
          type_reclamation: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date_resolution?: string | null
          description: string
          employe_id: string
          id?: string
          objet: string
          priorite?: string | null
          resolution?: string | null
          statut?: string | null
          traite_par?: string | null
          type_reclamation: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date_resolution?: string | null
          description?: string
          employe_id?: string
          id?: string
          objet?: string
          priorite?: string | null
          resolution?: string | null
          statut?: string | null
          traite_par?: string | null
          type_reclamation?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reclamations_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      recrutement: {
        Row: {
          candidat_email: string | null
          candidat_nom: string | null
          candidat_prenom: string | null
          candidat_telephone: string | null
          created_at: string | null
          cv_url: string | null
          date_candidature: string | null
          date_entretien: string | null
          etape: string | null
          id: string
          nombre_postes: number | null
          notes: string | null
          poste: string
          recruteur: string | null
          resultat: string | null
          service: string | null
          statut: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          candidat_email?: string | null
          candidat_nom?: string | null
          candidat_prenom?: string | null
          candidat_telephone?: string | null
          created_at?: string | null
          cv_url?: string | null
          date_candidature?: string | null
          date_entretien?: string | null
          etape?: string | null
          id?: string
          nombre_postes?: number | null
          notes?: string | null
          poste: string
          recruteur?: string | null
          resultat?: string | null
          service?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Update: {
          candidat_email?: string | null
          candidat_nom?: string | null
          candidat_prenom?: string | null
          candidat_telephone?: string | null
          created_at?: string | null
          cv_url?: string | null
          date_candidature?: string | null
          date_entretien?: string | null
          etape?: string | null
          id?: string
          nombre_postes?: number | null
          notes?: string | null
          poste?: string
          recruteur?: string | null
          resultat?: string | null
          service?: string | null
          statut?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      registre_appels: {
        Row: {
          activation_plan_urgence: boolean | null
          appelant_nom: string
          contact_telephonique: string | null
          created_at: string
          date_appel: string
          date_cloture: string | null
          delai_mobilisation_min: number | null
          description_faits: string
          deversement: boolean | null
          heure_alerte_hierarchie: string | null
          heure_arrivee_lieu: string | null
          heure_depart_equipe: string | null
          heure_fin_intervention: string | null
          heure_reception: string
          id: string
          localisation: string
          mesures_correctives: string | null
          mesures_urgence: string | null
          motif_appel: string
          niveau_gravite: string
          nombre_blesses: number | null
          numero_citerne: string | null
          numero_fiche: string
          numero_tracteur: string
          produit_transporte: string | null
          qualite_appelant: string | null
          quantite_chargee: number | null
          recepteur_appel: string
          recommandations: string | null
          secours_externes: string | null
          statut: string
          updated_at: string
          volume_deverse: number | null
        }
        ComputedFields: never
        Insert: {
          activation_plan_urgence?: boolean | null
          appelant_nom: string
          contact_telephonique?: string | null
          created_at?: string
          date_appel: string
          date_cloture?: string | null
          delai_mobilisation_min?: number | null
          description_faits: string
          deversement?: boolean | null
          heure_alerte_hierarchie?: string | null
          heure_arrivee_lieu?: string | null
          heure_depart_equipe?: string | null
          heure_fin_intervention?: string | null
          heure_reception: string
          id?: string
          localisation: string
          mesures_correctives?: string | null
          mesures_urgence?: string | null
          motif_appel: string
          niveau_gravite?: string
          nombre_blesses?: number | null
          numero_citerne?: string | null
          numero_fiche: string
          numero_tracteur: string
          produit_transporte?: string | null
          qualite_appelant?: string | null
          quantite_chargee?: number | null
          recepteur_appel: string
          recommandations?: string | null
          secours_externes?: string | null
          statut?: string
          updated_at?: string
          volume_deverse?: number | null
        }
        Update: {
          activation_plan_urgence?: boolean | null
          appelant_nom?: string
          contact_telephonique?: string | null
          created_at?: string
          date_appel?: string
          date_cloture?: string | null
          delai_mobilisation_min?: number | null
          description_faits?: string
          deversement?: boolean | null
          heure_alerte_hierarchie?: string | null
          heure_arrivee_lieu?: string | null
          heure_depart_equipe?: string | null
          heure_fin_intervention?: string | null
          heure_reception?: string
          id?: string
          localisation?: string
          mesures_correctives?: string | null
          mesures_urgence?: string | null
          motif_appel?: string
          niveau_gravite?: string
          nombre_blesses?: number | null
          numero_citerne?: string | null
          numero_fiche?: string
          numero_tracteur?: string
          produit_transporte?: string | null
          qualite_appelant?: string | null
          quantite_chargee?: number | null
          recepteur_appel?: string
          recommandations?: string | null
          secours_externes?: string | null
          statut?: string
          updated_at?: string
          volume_deverse?: number | null
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          created_at: string
          id: string
          module: string
          permission: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          module: string
          permission: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          module?: string
          permission?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      rubriques_paie: {
        Row: {
          actif: boolean | null
          base_calcul: string | null
          categorie: string | null
          code: string
          created_at: string | null
          description: string | null
          id: string
          montant_fixe: number | null
          nom: string
          obligatoire: boolean | null
          ordre: number | null
          plafond: number | null
          taux: number | null
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actif?: boolean | null
          base_calcul?: string | null
          categorie?: string | null
          code: string
          created_at?: string | null
          description?: string | null
          id?: string
          montant_fixe?: number | null
          nom: string
          obligatoire?: boolean | null
          ordre?: number | null
          plafond?: number | null
          taux?: number | null
          type: string
          updated_at?: string | null
        }
        Update: {
          actif?: boolean | null
          base_calcul?: string | null
          categorie?: string | null
          code?: string
          created_at?: string | null
          description?: string | null
          id?: string
          montant_fixe?: number | null
          nom?: string
          obligatoire?: boolean | null
          ordre?: number | null
          plafond?: number | null
          taux?: number | null
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      safe_to_load_controls: {
        Row: {
          chauffeur_id: string
          confirmation_chauffeur: boolean | null
          confirmation_controleur: boolean | null
          controleur_id: string | null
          created_at: string
          date_controle: string
          id: string
          is_blocking: boolean
          latitude: number | null
          lieu_controle: string | null
          local_id: string | null
          longitude: number | null
          observations: string | null
          signature_chauffeur_date: string | null
          signature_chauffeur_url: string | null
          signature_controleur_date: string | null
          signature_controleur_url: string | null
          statut: string
          sync_status: string | null
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id: string
          confirmation_chauffeur?: boolean | null
          confirmation_controleur?: boolean | null
          controleur_id?: string | null
          created_at?: string
          date_controle?: string
          id?: string
          is_blocking?: boolean
          latitude?: number | null
          lieu_controle?: string | null
          local_id?: string | null
          longitude?: number | null
          observations?: string | null
          signature_chauffeur_date?: string | null
          signature_chauffeur_url?: string | null
          signature_controleur_date?: string | null
          signature_controleur_url?: string | null
          statut?: string
          sync_status?: string | null
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          chauffeur_id?: string
          confirmation_chauffeur?: boolean | null
          confirmation_controleur?: boolean | null
          controleur_id?: string | null
          created_at?: string
          date_controle?: string
          id?: string
          is_blocking?: boolean
          latitude?: number | null
          lieu_controle?: string | null
          local_id?: string | null
          longitude?: number | null
          observations?: string | null
          signature_chauffeur_date?: string | null
          signature_chauffeur_url?: string | null
          signature_controleur_date?: string | null
          signature_controleur_url?: string | null
          statut?: string
          sync_status?: string | null
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "safe_to_load_controls_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safe_to_load_controls_controleur_id_fkey"
            columns: ["controleur_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safe_to_load_controls_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: false
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      safe_to_load_items: {
        Row: {
          categorie: string
          code_point: string
          commentaire: string | null
          control_id: string
          created_at: string
          id: string
          is_conforme: boolean | null
          is_critical: boolean
          libelle: string
          photos: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categorie: string
          code_point: string
          commentaire?: string | null
          control_id: string
          created_at?: string
          id?: string
          is_conforme?: boolean | null
          is_critical?: boolean
          libelle: string
          photos?: Json | null
          updated_at?: string
        }
        Update: {
          categorie?: string
          code_point?: string
          commentaire?: string | null
          control_id?: string
          created_at?: string
          id?: string
          is_conforme?: boolean | null
          is_critical?: boolean
          libelle?: string
          photos?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "safe_to_load_items_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "safe_to_load_controls"
            referencedColumns: ["id"]
          },
        ]
      }
      sanctions: {
        Row: {
          commentaires: string | null
          created_at: string | null
          date_debut: string | null
          date_fin: string | null
          date_sanction: string
          decision_par: string | null
          duree_jours: number | null
          employe_id: string
          fichier_url: string | null
          id: string
          motif: string
          statut: string | null
          type_sanction: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          commentaires?: string | null
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          date_sanction: string
          decision_par?: string | null
          duree_jours?: number | null
          employe_id: string
          fichier_url?: string | null
          id?: string
          motif: string
          statut?: string | null
          type_sanction: string
          updated_at?: string | null
        }
        Update: {
          commentaires?: string | null
          created_at?: string | null
          date_debut?: string | null
          date_fin?: string | null
          date_sanction?: string
          decision_par?: string | null
          duree_jours?: number | null
          employe_id?: string
          fichier_url?: string | null
          id?: string
          motif?: string
          statut?: string | null
          type_sanction?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sanctions_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
      security_audit_log: {
        Row: {
          created_at: string | null
          event_details: Json | null
          event_type: string
          id: string
          ip_address: unknown
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_details?: Json | null
          event_type: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_details?: Json | null
          event_type?: string
          id?: string
          ip_address?: unknown
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      societes: {
        Row: {
          adresse: string | null
          code_postal: string | null
          created_at: string
          email: string | null
          id: string
          logo_url: string | null
          nom: string
          pays: string | null
          siret: string | null
          statut: string | null
          telephone: string | null
          updated_at: string
          ville: string | null
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          code_postal?: string | null
          created_at?: string
          email?: string | null
          id?: string
          logo_url?: string | null
          nom: string
          pays?: string | null
          siret?: string | null
          statut?: string | null
          telephone?: string | null
          updated_at?: string
          ville?: string | null
        }
        Update: {
          adresse?: string | null
          code_postal?: string | null
          created_at?: string
          email?: string | null
          id?: string
          logo_url?: string | null
          nom?: string
          pays?: string | null
          siret?: string | null
          statut?: string | null
          telephone?: string | null
          updated_at?: string
          ville?: string | null
        }
        Relationships: []
      }
      socotac_audit: {
        Row: {
          action: string
          ancienne_valeur: string | null
          champ: string | null
          controle_id: string | null
          created_at: string
          id: string
          nouvelle_valeur: string | null
          utilisateur_id: string | null
          utilisateur_nom: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          ancienne_valeur?: string | null
          champ?: string | null
          controle_id?: string | null
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Update: {
          action?: string
          ancienne_valeur?: string | null
          champ?: string | null
          controle_id?: string | null
          created_at?: string
          id?: string
          nouvelle_valeur?: string | null
          utilisateur_id?: string | null
          utilisateur_nom?: string | null
        }
        Relationships: []
      }
      socotac_controles: {
        Row: {
          action_corrective: string | null
          conducteur_contact: string | null
          conducteur_nom: string | null
          created_at: string
          created_by: string | null
          created_by_nom: string | null
          date_contre_visite: string | null
          date_controle: string
          date_correction: string | null
          date_correction_prevue: string | null
          date_prochain_controle: string | null
          documents: NonNullable<Json>
          equipement_id: string | null
          equipement_remorque_id: string | null
          id: string
          immatriculation_remorque: string | null
          immatriculation_tracteur: string | null
          motif_rejet: string | null
          observations: string | null
          responsable_action: string | null
          resultat: string
          resultat_contre_visite: string | null
          updated_at: string
          updated_by: string | null
          updated_by_nom: string | null
        }
        ComputedFields: never
        Insert: {
          action_corrective?: string | null
          conducteur_contact?: string | null
          conducteur_nom?: string | null
          created_at?: string
          created_by?: string | null
          created_by_nom?: string | null
          date_contre_visite?: string | null
          date_controle: string
          date_correction?: string | null
          date_correction_prevue?: string | null
          date_prochain_controle?: string | null
          documents?: NonNullable<Json>
          equipement_id?: string | null
          equipement_remorque_id?: string | null
          id?: string
          immatriculation_remorque?: string | null
          immatriculation_tracteur?: string | null
          motif_rejet?: string | null
          observations?: string | null
          responsable_action?: string | null
          resultat?: string
          resultat_contre_visite?: string | null
          updated_at?: string
          updated_by?: string | null
          updated_by_nom?: string | null
        }
        Update: {
          action_corrective?: string | null
          conducteur_contact?: string | null
          conducteur_nom?: string | null
          created_at?: string
          created_by?: string | null
          created_by_nom?: string | null
          date_contre_visite?: string | null
          date_controle?: string
          date_correction?: string | null
          date_correction_prevue?: string | null
          date_prochain_controle?: string | null
          documents?: NonNullable<Json>
          equipement_id?: string | null
          equipement_remorque_id?: string | null
          id?: string
          immatriculation_remorque?: string | null
          immatriculation_tracteur?: string | null
          motif_rejet?: string | null
          observations?: string | null
          responsable_action?: string | null
          resultat?: string
          resultat_contre_visite?: string | null
          updated_at?: string
          updated_by?: string | null
          updated_by_nom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "socotac_controles_equipement_id_fkey"
            columns: ["equipement_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "socotac_controles_equipement_remorque_id_fkey"
            columns: ["equipement_remorque_id"]
            isOneToOne: false
            referencedRelation: "gmao_equipements"
            referencedColumns: ["id"]
          },
        ]
      }
      tarifs_destinations: {
        Row: {
          created_at: string
          destination: string
          distance_km: number | null
          id: string
          prix_unitaire_essence: number
          prix_unitaire_gasoil: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination: string
          distance_km?: number | null
          id?: string
          prix_unitaire_essence: number
          prix_unitaire_gasoil: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          destination?: string
          distance_km?: number | null
          id?: string
          prix_unitaire_essence?: number
          prix_unitaire_gasoil?: number
          updated_at?: string
        }
        Relationships: []
      }
      tarifs_hydrocarbures: {
        Row: {
          created_at: string
          destination: string
          id: string
          lieu_depart: string
          numero_ordre: number
          observations: string | null
          tarif_au_litre: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          destination: string
          id?: string
          lieu_depart: string
          numero_ordre: number
          observations?: string | null
          tarif_au_litre: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          destination?: string
          id?: string
          lieu_depart?: string
          numero_ordre?: number
          observations?: string | null
          tarif_au_litre?: number
          updated_at?: string
        }
        Relationships: []
      }
      tbm_presences: {
        Row: {
          chauffeur_id: string | null
          created_at: string
          date_presence: string | null
          employe_id: string | null
          id: string
          present: boolean
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chauffeur_id?: string | null
          created_at?: string
          date_presence?: string | null
          employe_id?: string | null
          id?: string
          present?: boolean
          session_id: string
          updated_at?: string
        }
        Update: {
          chauffeur_id?: string | null
          created_at?: string
          date_presence?: string | null
          employe_id?: string | null
          id?: string
          present?: boolean
          session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tbm_presences_chauffeur_id_fkey"
            columns: ["chauffeur_id"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tbm_presences_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tbm_presences_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "tbm_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      tbm_sessions: {
        Row: {
          annee: number
          created_at: string
          date_reunion: string | null
          id: string
          mois: number
          numero_reunion: number
          theme: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          annee: number
          created_at?: string
          date_reunion?: string | null
          id?: string
          mois: number
          numero_reunion: number
          theme?: string | null
          updated_at?: string
        }
        Update: {
          annee?: number
          created_at?: string
          date_reunion?: string | null
          id?: string
          mois?: number
          numero_reunion?: number
          theme?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      themes_formation: {
        Row: {
          actif: boolean
          created_at: string
          description: string | null
          duree_validite: number
          id: string
          nom: string
          obligatoire: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          created_at?: string
          description?: string | null
          duree_validite?: number
          id?: string
          nom: string
          obligatoire?: boolean
          updated_at?: string
        }
        Update: {
          actif?: boolean
          created_at?: string
          description?: string | null
          duree_validite?: number
          id?: string
          nom?: string
          obligatoire?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      user_audit_log: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: unknown
          target_id: string | null
          target_type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown
          target_id?: string | null
          target_type: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown
          target_id?: string | null
          target_type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_sessions: {
        Row: {
          created_at: string | null
          expires_at: string
          id: string
          ip_address: unknown
          session_token: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at: string
          id?: string
          ip_address?: unknown
          session_token: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string
          id?: string
          ip_address?: unknown
          session_token?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          created_at: string | null
          created_by: string | null
          email: string
          first_name: string
          id: string
          last_login: string | null
          last_name: string
          module_permissions: string[] | null
          password_hash: string
          roles: Database["public"]["Enums"]["user_role"][]
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          email: string
          first_name?: string
          id?: string
          last_login?: string | null
          last_name?: string
          module_permissions?: string[] | null
          password_hash?: string
          roles?: Database["public"]["Enums"]["user_role"][]
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          email?: string
          first_name?: string
          id?: string
          last_login?: string | null
          last_name?: string
          module_permissions?: string[] | null
          password_hash?: string
          roles?: Database["public"]["Enums"]["user_role"][]
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      validation_etapes: {
        Row: {
          commentaire: string | null
          controle_hsse_id: string | null
          controle_obc_id: string | null
          created_at: string
          date_validation: string | null
          diagnostic_maintenance_id: string | null
          etape: string
          id: string
          statut: string
          updated_at: string
          validateur_nom: string | null
          validateur_role: string | null
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          commentaire?: string | null
          controle_hsse_id?: string | null
          controle_obc_id?: string | null
          created_at?: string
          date_validation?: string | null
          diagnostic_maintenance_id?: string | null
          etape: string
          id?: string
          statut?: string
          updated_at?: string
          validateur_nom?: string | null
          validateur_role?: string | null
          workflow_id: string
        }
        Update: {
          commentaire?: string | null
          controle_hsse_id?: string | null
          controle_obc_id?: string | null
          created_at?: string
          date_validation?: string | null
          diagnostic_maintenance_id?: string | null
          etape?: string
          id?: string
          statut?: string
          updated_at?: string
          validateur_nom?: string | null
          validateur_role?: string | null
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_etapes_controle_hsse_id_fkey"
            columns: ["controle_hsse_id"]
            isOneToOne: false
            referencedRelation: "controles_hsse"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_etapes_controle_obc_id_fkey"
            columns: ["controle_obc_id"]
            isOneToOne: false
            referencedRelation: "controles_obc"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_etapes_diagnostic_maintenance_id_fkey"
            columns: ["diagnostic_maintenance_id"]
            isOneToOne: false
            referencedRelation: "diagnostics_maintenance"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_etapes_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "validation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      validation_historique: {
        Row: {
          ancien_statut: string | null
          commentaire: string | null
          created_at: string
          etape: string
          id: string
          nouveau_statut: string
          validateur_nom: string | null
          validateur_role: string | null
          workflow_id: string
        }
        ComputedFields: never
        Insert: {
          ancien_statut?: string | null
          commentaire?: string | null
          created_at?: string
          etape: string
          id?: string
          nouveau_statut: string
          validateur_nom?: string | null
          validateur_role?: string | null
          workflow_id: string
        }
        Update: {
          ancien_statut?: string | null
          commentaire?: string | null
          created_at?: string
          etape?: string
          id?: string
          nouveau_statut?: string
          validateur_nom?: string | null
          validateur_role?: string | null
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_historique_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "validation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      validation_workflows: {
        Row: {
          created_at: string
          id: string
          statut_global: string
          updated_at: string
          vehicule_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          statut_global?: string
          updated_at?: string
          vehicule_id: string
        }
        Update: {
          created_at?: string
          id?: string
          statut_global?: string
          updated_at?: string
          vehicule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_workflows_vehicule_id_fkey"
            columns: ["vehicule_id"]
            isOneToOne: true
            referencedRelation: "vehicules"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicules: {
        Row: {
          actif: boolean
          associe_id: string | null
          base: string | null
          capacite_max: number | null
          chauffeur_assigne: string | null
          configuration_remorque: string | null
          consommation_moyenne: number | null
          created_at: string
          date_fabrication: string | null
          date_sortie_flotte: string | null
          derniere_maintenance: string | null
          id: string
          immatriculation: string | null
          integration: string | null
          kilometrage: number | null
          lot: string | null
          marque: string | null
          modele: string | null
          motif_sortie_flotte: string | null
          numero: string
          numero_chassis: string | null
          photo_url: string | null
          prochaine_maintenance: string | null
          proprietaire_nom: string | null
          proprietaire_prenom: string | null
          remorque_configuration: string | null
          remorque_date_fabrication: string | null
          remorque_date_mise_circulation: string | null
          remorque_immatriculation: string | null
          remorque_marque: string | null
          remorque_modele: string | null
          remorque_numero_chassis: string | null
          remorque_volume_litres: number | null
          statut: string
          tracteur_configuration: string | null
          tracteur_date_fabrication: string | null
          tracteur_date_mise_circulation: string | null
          tracteur_immatriculation: string | null
          tracteur_marque: string | null
          tracteur_modele: string | null
          tracteur_numero_chassis: string | null
          type_transport: string
          type_vehicule: string
          unite_capacite: string | null
          updated_at: string
          validation_requise: boolean | null
          volume_tonnes: number | null
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          associe_id?: string | null
          base?: string | null
          capacite_max?: number | null
          chauffeur_assigne?: string | null
          configuration_remorque?: string | null
          consommation_moyenne?: number | null
          created_at?: string
          date_fabrication?: string | null
          date_sortie_flotte?: string | null
          derniere_maintenance?: string | null
          id?: string
          immatriculation?: string | null
          integration?: string | null
          kilometrage?: number | null
          lot?: string | null
          marque?: string | null
          modele?: string | null
          motif_sortie_flotte?: string | null
          numero: string
          numero_chassis?: string | null
          photo_url?: string | null
          prochaine_maintenance?: string | null
          proprietaire_nom?: string | null
          proprietaire_prenom?: string | null
          remorque_configuration?: string | null
          remorque_date_fabrication?: string | null
          remorque_date_mise_circulation?: string | null
          remorque_immatriculation?: string | null
          remorque_marque?: string | null
          remorque_modele?: string | null
          remorque_numero_chassis?: string | null
          remorque_volume_litres?: number | null
          statut?: string
          tracteur_configuration?: string | null
          tracteur_date_fabrication?: string | null
          tracteur_date_mise_circulation?: string | null
          tracteur_immatriculation?: string | null
          tracteur_marque?: string | null
          tracteur_modele?: string | null
          tracteur_numero_chassis?: string | null
          type_transport?: string
          type_vehicule?: string
          unite_capacite?: string | null
          updated_at?: string
          validation_requise?: boolean | null
          volume_tonnes?: number | null
        }
        Update: {
          actif?: boolean
          associe_id?: string | null
          base?: string | null
          capacite_max?: number | null
          chauffeur_assigne?: string | null
          configuration_remorque?: string | null
          consommation_moyenne?: number | null
          created_at?: string
          date_fabrication?: string | null
          date_sortie_flotte?: string | null
          derniere_maintenance?: string | null
          id?: string
          immatriculation?: string | null
          integration?: string | null
          kilometrage?: number | null
          lot?: string | null
          marque?: string | null
          modele?: string | null
          motif_sortie_flotte?: string | null
          numero?: string
          numero_chassis?: string | null
          photo_url?: string | null
          prochaine_maintenance?: string | null
          proprietaire_nom?: string | null
          proprietaire_prenom?: string | null
          remorque_configuration?: string | null
          remorque_date_fabrication?: string | null
          remorque_date_mise_circulation?: string | null
          remorque_immatriculation?: string | null
          remorque_marque?: string | null
          remorque_modele?: string | null
          remorque_numero_chassis?: string | null
          remorque_volume_litres?: number | null
          statut?: string
          tracteur_configuration?: string | null
          tracteur_date_fabrication?: string | null
          tracteur_date_mise_circulation?: string | null
          tracteur_immatriculation?: string | null
          tracteur_marque?: string | null
          tracteur_modele?: string | null
          tracteur_numero_chassis?: string | null
          type_transport?: string
          type_vehicule?: string
          unite_capacite?: string | null
          updated_at?: string
          validation_requise?: boolean | null
          volume_tonnes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicules_associe_id_fkey"
            columns: ["associe_id"]
            isOneToOne: false
            referencedRelation: "associes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicules_chauffeur_assigne_fkey"
            columns: ["chauffeur_assigne"]
            isOneToOne: false
            referencedRelation: "chauffeurs"
            referencedColumns: ["id"]
          },
        ]
      }
      visites_medicales: {
        Row: {
          certificat_url: string | null
          created_at: string | null
          date_prochaine: string | null
          date_visite: string
          employe_id: string
          id: string
          medecin: string | null
          observations: string | null
          restrictions: string | null
          resultat: string | null
          statut: string | null
          type_visite: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          certificat_url?: string | null
          created_at?: string | null
          date_prochaine?: string | null
          date_visite: string
          employe_id: string
          id?: string
          medecin?: string | null
          observations?: string | null
          restrictions?: string | null
          resultat?: string | null
          statut?: string | null
          type_visite: string
          updated_at?: string | null
        }
        Update: {
          certificat_url?: string | null
          created_at?: string | null
          date_prochaine?: string | null
          date_visite?: string
          employe_id?: string
          id?: string
          medecin?: string | null
          observations?: string | null
          restrictions?: string | null
          resultat?: string | null
          statut?: string | null
          type_visite?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "visites_medicales_employe_id_fkey"
            columns: ["employe_id"]
            isOneToOne: false
            referencedRelation: "employes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_create_user_with_auth: {
        Args: {
          p_email: string
          p_first_name: string
          p_last_name: string
          p_password: string
          p_role: string
        }
        Returns: Json
      }
      admin_user_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      calculer_statut_document: {
        Args: { date_expiration: string }
        Returns: string
      }
      check_resource_availability: {
        Args: {
          p_chauffeur_id: string
          p_date_debut: string
          p_date_fin: string
          p_mission_id?: string
          p_vehicule_id: string
        }
        Returns: {
          chauffeur_disponible: boolean
          message: string
          vehicule_disponible: boolean
        }[]
      }
      count_employes: { Args: Record<PropertyKey, never>; Returns: number }
      create_conversation_with_participants: {
        Args: {
          p_is_group?: boolean
          p_name?: string
          p_participant_ids?: string[]
        }
        Returns: string
      }
      create_or_reset_validation_workflow: {
        Args: { p_vehicule_id: string }
        Returns: string
      }
      create_user_with_role: {
        Args: {
          p_email: string
          p_first_name: string
          p_last_name: string
          p_role: string
          p_user_id?: string
        }
        Returns: Json
      }
      current_user_has_role: {
        Args: { _role: Database["public"]["Enums"]["user_role"] }
        Returns: boolean
      }
      current_user_is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      get_alertes_rh: {
        Args: Record<PropertyKey, never>
        Returns: {
          categorie: string
          date_echeance: string
          employe_id: string
          jours_restants: number
          message: string
          nom_complet: string
          priorite: string
          service: string
          type_alerte: string
        }[]
      }
      get_chauffeurs_fonction_rh: {
        Args: Record<PropertyKey, never>
        Returns: {
          chauffeur_id: string
          fonction: string
        }[]
      }
      get_formations_collaborateurs: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          nom: string
          poste: string
          prenom: string
          service: string
          statut: string
        }[]
      }
      get_my_conversation_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      get_or_sync_user_by_auth: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string | null
          created_by: string | null
          email: string
          first_name: string
          id: string
          last_login: string | null
          last_name: string
          module_permissions: string[] | null
          password_hash: string
          roles: Database["public"]["Enums"]["user_role"][]
          status: string
          updated_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "users"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_rh_dashboard_stats: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_rh_employes: {
        Args: Record<PropertyKey, never>
        Returns: {
          adresse: string | null
          age: number | null
          age_retraite: number
          anciennete_annees: number | null
          anciennete_transporteur: string | null
          base_affectation: string | null
          chauffeur_id: string | null
          created_at: string
          date_depart_retraite: string | null
          date_derniere_visite_medicale: string | null
          date_embauche: string | null
          date_expiration_permis: string | null
          date_fin_contrat: string | null
          date_fin_essai: string | null
          date_naissance: string | null
          date_obtention_permis: string | null
          date_prochaine_visite: string | null
          departement: string | null
          diplome: string | null
          email: string | null
          exclu_tbm: boolean
          fonction: string | null
          genre: string | null
          groupe_sanguin: string | null
          id: string
          id_conducteur: string | null
          immatricule_cnss: string | null
          jours_restants_contrat: number | null
          jours_restants_visite: number | null
          lien_urgence: string | null
          lieu_naissance: string | null
          matricule: string | null
          nationalite: string | null
          nom: string
          nom_mere: string | null
          nom_pere: string | null
          nombre_enfants: number | null
          numero_permis: string | null
          organisme_visite_medicale: string | null
          personne_urgence: string | null
          photo_url: string | null
          poste: string
          prenom: string
          remarques: string | null
          responsable_id: string | null
          salaire_base: number | null
          service: string
          site: string | null
          situation_familiale: string | null
          societe: string | null
          statut: string
          statut_visite_medicale: string | null
          telephone: string | null
          telephone_urgence: string | null
          type_contrat: string
          type_permis: string[] | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "employes"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_tbm_collaborateurs: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          nom: string
          poste: string
          prenom: string
          statut: string
        }[]
      }
      has_module_permission: {
        Args: { module_name: string; user_id: string }
        Returns: boolean
      }
      has_obc_access: { Args: { _user_id: string }; Returns: boolean }
      has_valid_safe_to_load: {
        Args: { p_vehicule_id: string }
        Returns: boolean
      }
      has_validation_role: {
        Args: { role_name: string; user_id: string }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_or_rh: { Args: { p_user_id: string }; Returns: boolean }
      is_admin_user: { Args: { user_id: string }; Returns: boolean }
      is_conversation_creator: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      is_conversation_member: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      user_has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      document_societe_statut:
        | "valide"
        | "expire"
        | "en_renouvellement"
        | "archive"
      module_permission:
        | "fleet"
        | "drivers"
        | "rh"
        | "cargo"
        | "missions"
        | "billing"
        | "dashboard"
      obc_violation_type:
        | "survitesse"
        | "freinage_excessif"
        | "acceleration_excessive"
        | "conduite_nuit"
        | "conduite_journaliere"
        | "conduite_continue"
        | "conduite_hebdomadaire"
        | "anomalie_obc"
      user_role:
        | "admin"
        | "transport"
        | "maintenance"
        | "rh"
        | "administratif"
        | "hsecq"
        | "obc"
        | "facturation"
        | "direction"
        | "transitaire"
        | "directeur_exploitation"
        | "dashboard_viewer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      document_societe_statut: [
        "valide",
        "expire",
        "en_renouvellement",
        "archive",
      ],
      module_permission: [
        "fleet",
        "drivers",
        "rh",
        "cargo",
        "missions",
        "billing",
        "dashboard",
      ],
      obc_violation_type: [
        "survitesse",
        "freinage_excessif",
        "acceleration_excessive",
        "conduite_nuit",
        "conduite_journaliere",
        "conduite_continue",
        "conduite_hebdomadaire",
        "anomalie_obc",
      ],
      user_role: [
        "admin",
        "transport",
        "maintenance",
        "rh",
        "administratif",
        "hsecq",
        "obc",
        "facturation",
        "direction",
        "transitaire",
        "directeur_exploitation",
        "dashboard_viewer",
      ],
    },
  },
} as const
